// Account actions Business OS takes on a physics account: grant a plan, reset
// the free quota, delete the account. The request is signed like the finance
// export (lib/business-os/export/hmac.ts, same nonce table) but with its own
// keys, BOS_ACTION_KEYS. Every accepted call is written to bos_action_log
// under the caller's idempotency key; a repeated key returns the stored answer
// without acting again. Migration 0025.
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { deleteAccountAndData } from "@/lib/account/delete-account";
import { forgetFreeUsage } from "@/lib/billing/deleted-usage";
import { allowanceFor } from "@/lib/billing/plans";
import { authenticateBusinessOs, type BosKey, type NonceStore } from "@/lib/business-os/export/hmac";
import type { BosEnvironment } from "@/lib/business-os/export/keys";

export interface ActionDeps {
  db: SupabaseClient;
  keys: BosKey[];
  nonceStore: NonceStore;
  now: () => Date;
  environment: BosEnvironment;
  projectId: string;
  testTransport: boolean;
  rateLimit: number;
}

type Outcome = { status: number; body: Record<string, unknown> };

const ACTIONS = new Set(["grant_plan", "reset_free_quota", "delete_account"]);
const PAID_PLANS = new Set(["starter", "pro"]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const IDEMPOTENCY_KEY = /^[A-Za-z0-9_-]{16,128}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 24 * 60 * 60 * 1000;

const answer = (outcome: Outcome, headers: Record<string, string> = {}) =>
  Response.json(outcome.body, { status: outcome.status, headers: { "cache-control": "private, no-store", ...headers } });
const fail = (status: number, error: string): Outcome => ({ status, body: { ok: false, error } });

export async function handleBusinessOsAction(request: Request, deps: ActionDeps): Promise<Response> {
  if (deps.keys.length === 0) return answer(fail(503, "UNCONFIGURED"));
  const url = new URL(request.url);
  const raw = new Uint8Array(await request.arrayBuffer());
  const auth = await authenticateBusinessOs({
    method: request.method,
    requestTarget: `${url.pathname}${url.search}`,
    body: raw,
    headers: request.headers,
    keys: deps.keys,
    nonceStore: deps.nonceStore,
    nowMs: deps.now().getTime(),
    deploymentProjectId: deps.projectId,
    deploymentEnvironment: deps.environment,
    tls: url.protocol === "https:" || request.headers.get("x-forwarded-proto") === "https",
    testTransport: deps.testTransport,
    rateLimit: deps.rateLimit,
  });
  if (!auth.ok) {
    const headers: Record<string, string> = auth.retryAfter ? { "retry-after": String(auth.retryAfter) } : {};
    return answer(fail(auth.status === 429 ? 429 : 401, auth.code), headers);
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(new TextDecoder().decode(raw));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return answer(fail(400, "INVALID_BODY"));
  }
  const { action, userId, idempotencyKey, actor } = body;
  if (
    typeof action !== "string" || !ACTIONS.has(action) ||
    typeof userId !== "string" || !UUID.test(userId) ||
    typeof idempotencyKey !== "string" || !IDEMPOTENCY_KEY.test(idempotencyKey) ||
    typeof actor !== "string" || actor.length < 1 || actor.length > 200
  ) {
    return answer(fail(400, "INVALID_BODY"));
  }

  const now = deps.now();
  let params: Record<string, unknown> = {};
  let grant: { plan: "starter" | "pro"; until: Date } | null = null;
  if (action === "grant_plan") {
    const until = grantEnd(body.until, now);
    if (typeof body.plan !== "string" || !PAID_PLANS.has(body.plan) || !until) return answer(fail(400, "INVALID_BODY"));
    grant = { plan: body.plan as "starter" | "pro", until };
    params = { plan: body.plan, until: body.until };
  }

  // Claim the idempotency key first: the unique index lets only one call act.
  const { error: claimError } = await deps.db.from("bos_action_log").insert({
    action, user_id: userId, actor, idempotency_key: idempotencyKey, request: params,
  });
  if (claimError) {
    if (claimError.code !== "23505") {
      console.error("[bos/actions] log insert failed:", claimError.message);
      return answer(fail(500, "LOG_UNAVAILABLE"));
    }
    const { data: prior } = await deps.db.from("bos_action_log")
      .select("action,user_id,result").eq("idempotency_key", idempotencyKey).maybeSingle();
    if (!prior || prior.action !== action || prior.user_id !== userId) return answer(fail(409, "IDEMPOTENCY_CONFLICT"));
    const stored = prior.result as Outcome | null;
    if (!stored) return answer(fail(409, "IN_PROGRESS"));
    return answer(stored, { "x-bos-idempotent-replay": "true" });
  }

  let outcome: Outcome;
  try {
    outcome = grant
      ? await grantPlan(deps.db, userId, grant.plan, grant.until, now)
      : action === "reset_free_quota"
        ? await resetFreeQuota(deps.db, userId)
        : await deleteAccount(deps.db, userId);
  } catch (e) {
    console.error(`[bos/actions] ${action} failed:`, (e as Error).message);
    outcome = fail(500, "ACTION_FAILED");
  }
  const { error: logError } = await deps.db.from("bos_action_log")
    .update({ result: outcome }).eq("idempotency_key", idempotencyKey);
  if (logError) console.error("[bos/actions] log update failed:", logError.message);
  console.log(`[bos/actions] ${action} on ${userId} by ${actor}: ${outcome.status}`);
  return answer(outcome);
}

/** `YYYY-MM-DD`, today or later and at most a year ahead → the end of that UTC day. */
function grantEnd(value: unknown, now: Date): Date | null {
  if (typeof value !== "string" || !DATE.test(value)) return null;
  const start = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(start.getTime()) || start.toISOString().slice(0, 10) !== value) return null;
  const end = new Date(start.getTime() + DAY_MS - 1);
  const limit = new Date(now);
  limit.setUTCFullYear(limit.getUTCFullYear() + 1);
  return end.getTime() > now.getTime() && start.getTime() <= limit.getTime() ? end : null;
}

/**
 * A paid plan until the given day, as provider 'manual': never charged, ignored
 * by the RevenueCat downgrade path, moved back to free by billing-renew (and
 * by the ask stream route) once cycle_end passes. The allowance is the plan's
 * monthly allowance for each started 30 days of the grant, one period with no
 * monthly reset. A plan someone is paying for (web or App Store) is not
 * overwritten; an earlier manual grant is replaced.
 */
async function grantPlan(db: SupabaseClient, userId: string, plan: "starter" | "pro", until: Date, now: Date): Promise<Outcome> {
  const { data: row, error } = await db.from("user_billing")
    .select("plan,status,provider,cycle_end").eq("user_id", userId).maybeSingle();
  if (error) throw new Error(error.message);
  if (!row) return fail(404, "ACCOUNT_MISSING");
  const paidRunning = row.plan !== "free" && row.provider !== "manual" && row.status !== "past_due" &&
    new Date(row.cycle_end as string).getTime() > now.getTime();
  if (paidRunning) return fail(409, "PAID_PLAN_ACTIVE");

  const periods = Math.max(1, Math.ceil((until.getTime() - now.getTime()) / (30 * DAY_MS)));
  const tokensAllowance = allowanceFor(plan) * periods;
  const { error: updateError } = await db.from("user_billing").update({
    plan,
    status: "active",
    provider: "manual",
    tokens_allowance: tokensAllowance,
    tokens_used: 0,
    cycle_start: now.toISOString(),
    cycle_end: until.toISOString(),
    next_charge_at: null,
    canceled_at: null,
    apple_expires_at: null,
    revolut_token: null,
  }).eq("user_id", userId);
  if (updateError) throw new Error(updateError.message);
  return { status: 200, body: { ok: true, plan, until: until.toISOString(), tokensAllowance } };
}

async function resetFreeQuota(db: SupabaseClient, userId: string): Promise<Outcome> {
  const { data, error } = await db.from("user_billing")
    .update({ free_questions_used: 0 }).eq("user_id", userId).select("user_id");
  if (error) throw new Error(error.message);
  if (!data || data.length === 0) return fail(404, "ACCOUNT_MISSING");
  const { data: found } = await db.auth.admin.getUserById(userId);
  await forgetFreeUsage(db, found?.user?.email);
  return { status: 200, body: { ok: true } };
}

async function deleteAccount(db: SupabaseClient, userId: string): Promise<Outcome> {
  const { data: found, error } = await db.auth.admin.getUserById(userId);
  if (error && error.status !== 404) throw new Error(error.message);
  if (!found?.user) return fail(404, "ACCOUNT_MISSING");
  const result = await deleteAccountAndData(db, found.user);
  if (!result.ok) return fail(500, result.error);
  return { status: 200, body: { ok: true, hadActivePlan: result.hadActivePlan } };
}
