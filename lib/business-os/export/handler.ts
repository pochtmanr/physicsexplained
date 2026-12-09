import { RECORDS_ENDPOINT } from "./constants";
import { decodeCursor, queryBinding } from "./cursors";
import {
  GuardError,
  assertEmptyGetBody,
  assertRange,
  readInstant,
  readInterval,
  readPageLimit,
  type Resync,
} from "./guards";
import { authenticateBusinessOs, type BosKey } from "./hmac";
import type { BosEnvironment } from "./keys";
import type { NonceStore } from "./nonce-store";
import { redactExport } from "./redact";
import {
  newSnapshot,
  pageRecords,
  parseSnapshot,
  reportProvider,
  toBalances,
  toCapabilities,
  toFinanceDaily,
  toFinanceSummary,
  toHealth,
  toOperations,
  toOverview,
  toReconciliation,
  toSubscriptions,
  unsupportedAnalytics,
  type Snapshot,
} from "./shape";
import { instant, type ExportStore } from "./store";

export interface BosDeps {
  store: ExportStore;
  nonceStore: NonceStore;
  keys: BosKey[];
  now: () => Date;
  environment: BosEnvironment;
  projectId: string;
  testTransport: boolean;
  rateLimit: number;
}

const BASE = "/api/business-os/v1";
export const BUSINESS_OS_ROUTES: readonly string[] = [
  "capabilities",
  "health",
  "overview",
  "finance/summary",
  "finance/daily",
  "finance/records",
  "finance/balances",
  "finance/reconciliation",
  "subscriptions/summary",
  "operations/daily",
  "analytics/report",
];

const RESYNC: Resync = { drop_cursor: true, endpoint: RECORDS_ENDPOINT, reuse_original_from_to: true };

export async function handleBusinessOs(request: Request, deps: BosDeps): Promise<Response> {
  const url = new URL(request.url);
  const route = url.pathname.startsWith(`${BASE}/`) ? url.pathname.slice(BASE.length + 1) : "";
  if (!BUSINESS_OS_ROUTES.includes(route)) return problem(404, "malformed_parameter", "Unknown route.", false);
  const body = new Uint8Array(await request.arrayBuffer());
  const tls = url.protocol === "https:" || request.headers.get("x-forwarded-proto") === "https";
  if (deps.keys.length === 0) {
    return problem(503, "temporary_unavailable", "Export keys are not configured.", true);
  }
  const auth = await authenticateBusinessOs({
    method: request.method,
    requestTarget: `${url.pathname}${url.search}`,
    body,
    headers: request.headers,
    keys: deps.keys,
    nonceStore: deps.nonceStore,
    nowMs: deps.now().getTime(),
    deploymentProjectId: deps.projectId,
    deploymentEnvironment: deps.environment,
    tls,
    testTransport: deps.testTransport,
    rateLimit: deps.rateLimit,
  });
  if (!auth.ok) return problem(auth.status, auth.code, auth.message, auth.retryable, auth.retryAfter);
  try {
    assertEmptyGetBody(body);
    return json(await dispatch(route, url.searchParams, deps), 200);
  } catch (error) {
    if (error instanceof GuardError) {
      return problem(error.status, error.code, error.message, error.retryable, undefined, error.resync);
    }
    return problem(503, "temporary_unavailable", "The export is temporarily unavailable.", true);
  }
}

async function snapshotFor(store: ExportStore, snapshotId: string | null, now: Date): Promise<Snapshot> {
  if (!snapshotId) return newSnapshot(await store.highWatermark(), now);
  const snapshot = parseSnapshot(snapshotId);
  if (!snapshot) throw new GuardError(410, "snapshot_expired", false, "Snapshot expired.", RESYNC);
  return snapshot;
}

async function dispatch(route: string, params: URLSearchParams, deps: BosDeps): Promise<unknown> {
  const now = deps.now();
  const generatedAt = instant(now);
  const env = deps.environment;
  if (route === "finance/records") return records(params, deps, generatedAt, now);
  if (route === "capabilities" || route === "health") {
    const snapshot = await snapshotFor(deps.store, params.get("snapshot_id"), now);
    if (route === "health") return toHealth(env, snapshot, generatedAt);
    return toCapabilities(await deps.store.ledger(snapshot.watermark), env, snapshot, generatedAt);
  }
  if (route === "analytics/report") {
    const provider = params.get("provider");
    const report = params.get("report");
    if (!provider || !report) throw new GuardError(400, "missing_required_parameter", false, "Missing provider or report.");
    if (reportProvider(report) !== provider) {
      throw new GuardError(422, "unsupported_dataset", false, "The report is not in the contract.");
    }
    const query = readInterval(params);
    const snapshot = await snapshotFor(deps.store, query.snapshotId, now);
    const limit = readPageLimit(params.get("limit"));
    return unsupportedAnalytics({ provider, report, from: query.from, to: query.to, limit, environment: env, snapshot, generatedAt });
  }
  const query = readInterval(params);
  const snapshot = await snapshotFor(deps.store, query.snapshotId, now);
  if (route === "finance/balances") {
    const asOf = readInstant(params.get("as_of"), "as_of", true) as string;
    return toBalances(env, snapshot, generatedAt, asOf);
  }
  if (route === "finance/reconciliation") return toReconciliation(query, env, snapshot, generatedAt);
  if (route === "subscriptions/summary") {
    return toSubscriptions(await deps.store.subscriptions(), query, env, snapshot, generatedAt);
  }
  const rows = await deps.store.ledger(snapshot.watermark);
  if (route === "finance/summary") return toFinanceSummary(rows, query, env, snapshot, generatedAt);
  if (route === "finance/daily") return toFinanceDaily(rows, query, env, snapshot, generatedAt);
  const facts = await deps.store.subscriptions();
  if (route === "operations/daily") return toOperations(rows, facts, query, env, snapshot, generatedAt);
  return toOverview(rows, facts, query, env, snapshot, generatedAt);
}

async function records(params: URLSearchParams, deps: BosDeps, generatedAt: string, now: Date) {
  const from = readInstant(params.get("from"), "from", false);
  const to = readInstant(params.get("to"), "to", false);
  if (from && to) assertRange(from, to);
  const limit = readPageLimit(params.get("limit"));
  const binding = queryBinding(params);
  const wire = params.get("cursor");
  let snapshot: Snapshot;
  let after = "0";
  if (wire) {
    const cursor = decodeCursor(wire);
    if (!cursor) throw new GuardError(400, "malformed_parameter", false, "Cursor is malformed.");
    if (cursor.expires_at <= generatedAt) {
      throw new GuardError(410, "cursor_expired", false, "Cursor expired. Drop the cursor and bootstrap a new snapshot.", RESYNC);
    }
    if (
      cursor.project_id !== deps.projectId ||
      cursor.environment !== deps.environment ||
      cursor.endpoint !== RECORDS_ENDPOINT ||
      cursor.query_sha256 !== binding
    ) {
      throw new GuardError(422, "cursor_query_mismatch", false, "Cursor does not match this query.");
    }
    if (cursor.after_change_sequence === cursor.high_watermark) {
      // The last pass finished: this is the next sync, on a fresh cutoff.
      snapshot = await snapshotFor(deps.store, null, now);
      after = cursor.high_watermark;
    } else {
      snapshot = await snapshotFor(deps.store, cursor.snapshot_id, now);
      after = cursor.after_change_sequence;
    }
  } else {
    snapshot = await snapshotFor(deps.store, params.get("snapshot_id"), now);
  }
  return pageRecords({
    rows: await deps.store.ledger(snapshot.watermark),
    after,
    limit,
    snapshot,
    generatedAt,
    environment: deps.environment,
    binding,
    now,
    from,
    to,
  });
}

function json(body: unknown, status: number, retryAfter?: number): Response {
  const headers = new Headers({ "cache-control": "private, no-store", "content-type": "application/json" });
  if (retryAfter) headers.set("retry-after", String(retryAfter));
  return new Response(JSON.stringify(redactExport(body)), { status, headers });
}

function problem(
  status: number,
  code: string,
  message: string,
  retryable: boolean,
  retryAfter?: number,
  resync?: Resync,
): Response {
  return json({ error: { code, message, retryable, ...(resync ? { resync } : {}) } }, status, retryAfter);
}
