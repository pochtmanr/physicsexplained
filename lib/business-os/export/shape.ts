import { contentHash } from "./canonical";
import {
  CONTRACT_VERSION,
  FORMULA_VERSION,
  FX_POLICY_VERSION,
  PRODUCT_NAME,
  PROJECT_ID,
  RECORDS_ENDPOINT,
  TIMEZONE,
} from "./constants";
import { cursorExpiry, encodeCursor, type CursorPayload } from "./cursors";
import { MAX_PAGE_SIZE, MAX_RANGE_DAYS } from "./guards";
import { instant, type LedgerRow, type SubscriptionFacts } from "./store";

// What Physics can and cannot report, said once and repeated on every figure:
// web sales through Revolut are exact; App Store sales, fees, tax and costs are
// not known here and are sent as null with a reason, never as zero.

export interface Snapshot {
  id: string;
  watermark: string;
  dataAsOf: string;
}

/** The snapshot id carries its own cutoff, so nothing has to be stored to honour it later. */
export function newSnapshot(watermark: string, now: Date): Snapshot {
  const dataAsOf = instant(now);
  return { id: `snap.${watermark}.${dataAsOf.replace(/[-:]/g, "")}`, watermark, dataAsOf };
}

export function parseSnapshot(id: string): Snapshot | null {
  const match = /^snap\.([1-9][0-9]*)\.(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/.exec(id);
  if (!match) return null;
  const [, watermark, y, mo, d, h, mi, s] = match;
  return { id, watermark, dataAsOf: `${y}-${mo}-${d}T${h}:${mi}:${s}Z` };
}

function envelope(environment: string, snapshot: Snapshot, generatedAt: string) {
  return {
    schema_version: "1.0.0" as const,
    contract_version: CONTRACT_VERSION,
    project_id: PROJECT_ID,
    environment,
    snapshot_id: snapshot.id,
    generated_at: generatedAt,
    data_as_of: snapshot.dataAsOf,
  };
}

function period(from: string, to: string) {
  return { from, to, timezone: TIMEZONE };
}

function decimal(cents: number): string {
  return `${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, "0")}`;
}

/** Record ids come from the payment provider; keep them inside the contract's id alphabet. */
function safeId(value: string): string {
  const cleaned = value.replace(/[^A-Za-z0-9._:-]/g, "-").replace(/^[^A-Za-z0-9]+/, "");
  return (cleaned || "unknown").slice(0, 128);
}

// ---------------------------------------------------------------------------
// Records
// ---------------------------------------------------------------------------

export function toRecord(row: LedgerRow, environment: string): Record<string, unknown> {
  const amount = decimal(row.amount_cents);
  const sale = row.record_type === "sale";
  const record: Record<string, unknown> = {
    record_id: row.record_id,
    revision: row.revision,
    change_sequence: row.change_sequence,
    record_type: row.record_type,
    project_id: PROJECT_ID,
    source_system: "revolut",
    source_account_id: "revolut-merchant",
    environment,
    external_object_id: safeId(row.external_order_id),
    economic_transaction_id: `order:${row.order_id}`,
    occurred_at: row.occurred_at,
    updated_at: row.recorded_at,
    status: row.status,
    original_amount: { amount, currency: row.currency, quality: "actual" },
    quality: "actual",
    formula_version: FORMULA_VERSION,
    economic_direction: sale ? "inflow" : "outflow",
    counts_as_new_revenue: sale,
    source_as_of: row.recorded_at,
    retrieved_at: row.recorded_at,
    source_gbp_valuation: {
      amount: null,
      currency: "GBP",
      quality: "unavailable",
      reason: "fx_policy_not_configured",
      rate: null,
      rate_source: null,
      effective_at: null,
      policy_version: FX_POLICY_VERSION,
      source_amount: amount,
      source_currency: row.currency,
    },
    tax_inclusion: "unknown",
    subscription_id: row.subscriber_ref,
    product_id: safeId(row.plan),
    channel: "web",
    processor: "revolut",
  };
  if (!sale) record.parent_record_id = `revolut-order:${row.order_id}`;
  if (row.revision > 1) record.supersedes_revision = row.revision - 1;
  record.content_hash = contentHash(record);
  return record;
}

export function pageRecords(input: {
  rows: LedgerRow[];
  after: string;
  limit: number;
  snapshot: Snapshot;
  generatedAt: string;
  environment: string;
  binding: string;
  now: Date;
  from: string | null;
  to: string | null;
}) {
  const after = BigInt(input.after);
  const watermark = BigInt(input.snapshot.watermark);
  const rows = input.rows
    .filter((row) => {
      const sequence = BigInt(row.change_sequence);
      return sequence > after && sequence <= watermark;
    })
    .filter((row) => !input.from || row.occurred_at >= input.from)
    .filter((row) => !input.to || row.occurred_at < input.to);
  const pageRows = rows.slice(0, input.limit);
  const hasMore = rows.length > input.limit;
  const last = pageRows[pageRows.length - 1];
  const expires = cursorExpiry(input.now);
  const cursor = (afterSequence: string): CursorPayload => ({
    v: 1,
    project_id: PROJECT_ID,
    environment: input.environment as CursorPayload["environment"],
    endpoint: RECORDS_ENDPOINT,
    query_sha256: input.binding,
    snapshot_id: input.snapshot.id,
    high_watermark: input.snapshot.watermark,
    after_change_sequence: afterSequence,
    expires_at: expires,
  });
  return {
    ...envelope(input.environment, input.snapshot, input.generatedAt),
    high_watermark: input.snapshot.watermark,
    query_binding_sha256: input.binding,
    records: pageRows.map((row) => toRecord(row, input.environment)),
    page: {
      limit: input.limit,
      has_more: hasMore,
      next_cursor: hasMore && last ? encodeCursor(cursor(last.change_sequence)) : null,
      cursor_expires_at: expires,
      next_sync_checkpoint: hasMore ? null : encodeCursor(cursor(input.snapshot.watermark)),
    },
  };
}

// ---------------------------------------------------------------------------
// Money figures
// ---------------------------------------------------------------------------

/** The current state of each record: its highest revision, and only if still posted. */
export function posted(rows: LedgerRow[]): LedgerRow[] {
  const latest = new Map<string, LedgerRow>();
  for (const row of rows) {
    const seen = latest.get(row.record_id);
    if (!seen || row.revision > seen.revision) latest.set(row.record_id, row);
  }
  return [...latest.values()].filter((row) => row.status === "posted");
}

interface Totals {
  /** Cents per currency. A currency is present only if a record contributed. */
  gross: Map<string, number>;
  refunded: Map<string, number>;
}

function totals(rows: LedgerRow[], from: string, to: string): Totals {
  const result: Totals = { gross: new Map(), refunded: new Map() };
  for (const row of rows) {
    if (row.occurred_at < from || row.occurred_at >= to) continue;
    const bucket = row.record_type === "sale" ? result.gross : result.refunded;
    bucket.set(row.currency, (bucket.get(row.currency) ?? 0) + row.amount_cents);
  }
  return result;
}

type Metric = Record<string, unknown>;

function drill(snapshot: Snapshot, from: string, to: string, recordTypes: string[]) {
  return {
    dataset: "finance.records",
    snapshot_id: snapshot.id,
    filter: { project_id: PROJECT_ID, from, to, basis: "purchase", record_types: recordTypes },
  };
}

const UNKNOWN: Array<[string, string, string[]]> = [
  ["sales_tax", "missing_sales_tax", ["sale", "refund"]],
  ["store_and_processor_fees", "missing_processor_fees", ["fee"]],
  ["net_sales", "missing_sales_tax", ["sale", "refund"]],
  ["net_proceeds", "missing_fee_and_tax_components", ["sale", "refund", "fee"]],
  ["direct_costs", "missing_direct_costs", ["direct_cost"]],
  ["contribution_profit", "incomplete_costs", ["sale", "direct_cost"]],
  ["operating_expenses", "missing_operating_expenses", ["expense"]],
  ["operating_profit", "incomplete_costs", ["sale", "expense"]],
  ["net_profit", "incomplete_costs_and_taxes", ["sale", "expense"]],
];

/**
 * The eleven contract metrics in one currency. `gross` and `refunded` are cents,
 * or null when the figure cannot be stated in this currency (no FX evidence).
 */
function metricsIn(
  currency: string,
  gross: number | null,
  refunded: number | null,
  snapshot: Snapshot,
  from: string,
  to: string,
): Record<string, Metric> {
  const known = (cents: number | null, coverage: string, types: string[]): Metric =>
    cents === null
      ? {
          amount: null,
          currency,
          quality: "unavailable",
          coverage: "missing",
          drill_through: drill(snapshot, from, to, types),
          reason: "missing_fx_evidence",
        }
      : { amount: decimal(cents), currency, quality: "actual", coverage, drill_through: drill(snapshot, from, to, types) };
  const metrics: Record<string, Metric> = {
    // Partial: App Store sales are not in this export.
    gross_customer_sales: known(gross, "partial", ["sale"]),
    refunded_principal: known(refunded, "complete", ["refund"]),
  };
  for (const [name, reason, types] of UNKNOWN) {
    metrics[name] = {
      amount: null,
      currency,
      quality: "unavailable",
      coverage: "missing",
      drill_through: drill(snapshot, from, to, types),
      reason,
    };
  }
  return metrics;
}

/** GBP figures: a measured zero when nothing was sold, otherwise unknown until Business OS converts. */
function gbpMetrics(sum: Totals, snapshot: Snapshot, from: string, to: string) {
  const inGbp = (bucket: Map<string, number>): number | null => {
    const others = [...bucket.keys()].filter((currency) => currency !== "GBP");
    return others.length > 0 ? null : (bucket.get("GBP") ?? 0);
  };
  return metricsIn("GBP", inGbp(sum.gross), inGbp(sum.refunded), snapshot, from, to);
}

function coverage(sum: Totals) {
  const foreign = [...sum.gross.keys(), ...sum.refunded.keys()].some((currency) => currency !== "GBP");
  return {
    status: "partial",
    missing: [
      "apple_app_store_sales",
      "sales_tax",
      "processor_fees",
      "direct_costs",
      "operating_expenses",
      ...(foreign ? ["fx_evidence"] : []),
    ],
  };
}

const FINANCE_WARNINGS = [
  "Web sales through Revolut only. App Store sales are not in this export.",
  "Sales are in the currency charged. GBP values are left to Business OS.",
];

export function toFinanceSummary(
  rows: LedgerRow[],
  query: { from: string; to: string },
  environment: string,
  snapshot: Snapshot,
  generatedAt: string,
) {
  const sum = totals(posted(rows), query.from, query.to);
  const currencies = [...new Set([...sum.gross.keys(), ...sum.refunded.keys()])].sort();
  return {
    ...envelope(environment, snapshot, generatedAt),
    period: period(query.from, query.to),
    reporting_currency: "GBP" as const,
    basis: "purchase" as const,
    formula_version: FORMULA_VERSION,
    fx_policy_version: FX_POLICY_VERSION,
    coverage: coverage(sum),
    posting: false as const,
    metrics: gbpMetrics(sum, snapshot, query.from, query.to),
    native_currency_subtotals: currencies.map((currency) => ({
      currency,
      metrics: metricsIn(
        currency,
        sum.gross.get(currency) ?? 0,
        sum.refunded.get(currency) ?? 0,
        snapshot,
        query.from,
        query.to,
      ),
    })),
    warnings: FINANCE_WARNINGS,
  };
}

// ---------------------------------------------------------------------------
// Local days
// ---------------------------------------------------------------------------

const LONDON = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIMEZONE,
  hourCycle: "h23",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

/** London wall-clock time of an instant, expressed as if it were UTC. */
function londonWallMs(utcMs: number): number {
  const parts: Record<string, number> = {};
  for (const part of LONDON.formatToParts(new Date(utcMs))) {
    if (part.type !== "literal") parts[part.type] = Number(part.value);
  }
  return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
}

/** The instant a London calendar day starts. Clocks change at 01:00 UTC, never at midnight. */
function londonDayStart(dayMs: number): number {
  const guess = dayMs - (londonWallMs(dayMs) - dayMs);
  return dayMs - (londonWallMs(guess) - guess);
}

export interface LocalDay {
  date: string;
  from: string;
  to: string;
  partial: boolean;
  coveredFrom: string;
  coveredTo: string;
}

/** London days touched by [from, to), cut at the data cutoff. Days with no covered time are left out. */
export function londonDays(from: string, to: string, dataAsOf: string): LocalDay[] {
  const days: LocalDay[] = [];
  const fromMs = Date.parse(from);
  const toMs = Math.min(Date.parse(to), Date.parse(dataAsOf));
  if (toMs <= fromMs) return days;
  const wall = londonWallMs(fromMs);
  let dayMs = Date.UTC(new Date(wall).getUTCFullYear(), new Date(wall).getUTCMonth(), new Date(wall).getUTCDate());
  for (; ; dayMs += 86_400_000) {
    const start = londonDayStart(dayMs);
    if (start >= toMs) break;
    const end = londonDayStart(dayMs + 86_400_000);
    const coveredFrom = Math.max(start, fromMs);
    const coveredTo = Math.min(end, toMs);
    days.push({
      date: new Date(dayMs).toISOString().slice(0, 10),
      from: instant(new Date(start)),
      to: instant(new Date(end)),
      partial: coveredFrom > start || coveredTo < end,
      coveredFrom: instant(new Date(coveredFrom)),
      coveredTo: instant(new Date(coveredTo)),
    });
  }
  return days;
}

export function toFinanceDaily(
  rows: LedgerRow[],
  query: { from: string; to: string },
  environment: string,
  snapshot: Snapshot,
  generatedAt: string,
) {
  const current = posted(rows);
  const buckets = londonDays(query.from, query.to, snapshot.dataAsOf).map((day) => {
    const sum = totals(current, day.coveredFrom, day.coveredTo);
    const metrics = gbpMetrics(sum, snapshot, day.from, day.to);
    return {
      date: day.date,
      timezone: TIMEZONE,
      partial: day.partial,
      bounds: { from: day.from, to: day.to },
      ...(day.partial ? { covered_from: day.coveredFrom, covered_to: day.coveredTo } : {}),
      metrics: {
        gross_customer_sales: metrics.gross_customer_sales,
        refunded_principal: metrics.refunded_principal,
        net_proceeds: metrics.net_proceeds,
      },
    };
  });
  return {
    ...envelope(environment, snapshot, generatedAt),
    period: period(query.from, query.to),
    reporting_currency: "GBP" as const,
    basis: "purchase" as const,
    formula_version: FORMULA_VERSION,
    coverage: coverage(totals(current, query.from, query.to)),
    posting: false as const,
    balances_included: false as const,
    buckets,
    warnings: [...FINANCE_WARNINGS, "Partial local days are not complete day totals."],
  };
}

export function toBalances(environment: string, snapshot: Snapshot, generatedAt: string, asOf: string) {
  return {
    ...envelope(environment, snapshot, generatedAt),
    as_of_requested: asOf,
    posting: false as const,
    balances_are_not_additive: true as const,
    snapshots: [],
    warnings: ["Physics has no balance source: no bank or processor balance is imported."],
  };
}

export function toReconciliation(
  query: { from: string; to: string },
  environment: string,
  snapshot: Snapshot,
  generatedAt: string,
) {
  return {
    ...envelope(environment, snapshot, generatedAt),
    period: period(query.from, query.to),
    posting: false as const,
    runs: [],
    warnings: ["Physics has no statement source: sales are not reconciled against a bank or processor statement."],
  };
}

// ---------------------------------------------------------------------------
// Subscriptions and operations
// ---------------------------------------------------------------------------

interface SubscriptionCounts {
  activeContracts: number;
  paidAccess: number;
  appleContracts: number;
}

function countSubscriptions(facts: SubscriptionFacts): SubscriptionCounts {
  const counts: SubscriptionCounts = { activeContracts: 0, paidAccess: 0, appleContracts: 0 };
  for (const group of facts.accounts) {
    // A cancelled plan keeps access until its period ends; a past-due one does not.
    if (group.status === "active" || group.status === "canceled") counts.paidAccess += group.accounts;
    // A plan granted from Business OS (provider 'manual') gives access but is not a paid contract.
    if (group.status !== "active" || group.provider === "manual") continue;
    counts.activeContracts += group.accounts;
    if (group.provider === "apple") counts.appleContracts += group.accounts;
  }
  return counts;
}

function subscriberCounts(counts: SubscriptionCounts) {
  return {
    active_contracts: { value: counts.activeContracts },
    // One subscription per account, so customers and contracts are the same number.
    active_customers: { value: counts.activeContracts },
    paid_access_accounts: { value: counts.paidAccess },
  };
}

/** Monthly recurring revenue of web subscriptions at list price. App Store prices are not known here. */
function mrr(facts: SubscriptionFacts, snapshot: Snapshot): Metric {
  const drillThrough = {
    dataset: "subscriptions.summary",
    snapshot_id: snapshot.id,
    filter: { project_id: PROJECT_ID, as_of: snapshot.dataAsOf },
  };
  const web = facts.accounts.filter((group) => group.status === "active" && group.provider !== "apple" && group.provider !== "manual");
  const unavailable = (reason: string): Metric => ({
    amount: null,
    currency: "USD",
    quality: "unavailable",
    coverage: "missing",
    drill_through: drillThrough,
    reason,
  });
  let cents = 0;
  const currencies = new Set<string>();
  for (const group of web) {
    const price = facts.prices[group.plan];
    if (!price) return unavailable("plan_price_unknown");
    currencies.add(price.currency);
    cents += price.amount_cents * group.accounts;
  }
  if (currencies.size > 1) return unavailable("mixed_currency_without_fx");
  if (cents === 0) {
    return { amount: "0.00", currency: "USD", quality: "actual", coverage: "partial", drill_through: drillThrough };
  }
  return {
    amount: decimal(cents),
    currency: [...currencies][0],
    quality: "estimated",
    coverage: "partial",
    drill_through: drillThrough,
    reason: "list_price_not_charged_amount",
  };
}

export function toSubscriptions(
  facts: SubscriptionFacts,
  query: { from: string; to: string },
  environment: string,
  snapshot: Snapshot,
  generatedAt: string,
) {
  const counts = countSubscriptions(facts);
  return {
    ...envelope(environment, snapshot, generatedAt),
    period: period(query.from, query.to),
    as_of: snapshot.dataAsOf,
    supported: true as const,
    posting: false as const,
    metrics: { ...subscriberCounts(counts), mrr: mrr(facts, snapshot) },
    warnings: [
      "Counts are the state now, not at the end of the requested period.",
      `MRR is web subscriptions at list price. ${counts.appleContracts} App Store subscription(s) are counted but not priced.`,
    ],
  };
}

export function toOperations(
  rows: LedgerRow[],
  facts: SubscriptionFacts,
  query: { from: string; to: string },
  environment: string,
  snapshot: Snapshot,
  generatedAt: string,
) {
  // A subscriber's first paid order is a new contract; later ones are renewals.
  const firstSale = new Map<string, string>();
  for (const row of posted(rows)) {
    if (row.record_type !== "sale") continue;
    const seen = firstSale.get(row.subscriber_ref);
    if (!seen || row.occurred_at < seen) firstSale.set(row.subscriber_ref, row.occurred_at);
  }
  const starts = [...firstSale.values()];
  const counts = countSubscriptions(facts);
  const buckets = londonDays(query.from, query.to, snapshot.dataAsOf).map((day) => {
    const today = day.coveredTo === snapshot.dataAsOf;
    return {
      date: day.date,
      timezone: TIMEZONE,
      partial: day.partial,
      flows: [
        {
          name: "new_contracts",
          count: starts.filter((at) => at >= day.coveredFrom && at < day.coveredTo).length,
          additive: true as const,
        },
      ],
      // Stocks are only known as of now, so only the current day carries them.
      stocks: today
        ? [
            { name: "paid_access_accounts", count: counts.paidAccess, additive: false as const, as_of: snapshot.dataAsOf },
            { name: "active_contracts", count: counts.activeContracts, additive: false as const, as_of: snapshot.dataAsOf },
          ]
        : [],
    };
  });
  return {
    ...envelope(environment, snapshot, generatedAt),
    period: period(query.from, query.to),
    posting: false as const,
    buckets,
    warnings: ["New contracts are first web payments. App Store subscriptions start outside this export."],
  };
}

export function toOverview(
  rows: LedgerRow[],
  facts: SubscriptionFacts,
  query: { from: string; to: string },
  environment: string,
  snapshot: Snapshot,
  generatedAt: string,
) {
  const sum = totals(posted(rows), query.from, query.to);
  return {
    ...envelope(environment, snapshot, generatedAt),
    period: period(query.from, query.to),
    reporting_currency: "GBP" as const,
    basis: "purchase" as const,
    formula_version: FORMULA_VERSION,
    fx_policy_version: FX_POLICY_VERSION,
    coverage: coverage(sum),
    posting: false as const,
    metrics: gbpMetrics(sum, snapshot, query.from, query.to),
    subscriber_counts: subscriberCounts(countSubscriptions(facts)),
    // Business OS reads Google Analytics and Search Console itself.
    traffic_highlights: [],
    warnings: FINANCE_WARNINGS,
  };
}

// ---------------------------------------------------------------------------
// Capabilities, health, analytics
// ---------------------------------------------------------------------------

const ANALYTICS_REPORTS: Record<string, "ga4" | "gsc" | "vercel"> = {
  ga4_overview_daily: "ga4",
  ga4_breakdown: "ga4",
  ga4_period_unique_users: "ga4",
  gsc_daily_totals: "gsc",
  gsc_dimension_rows: "gsc",
  vercel_daily: "vercel",
};

export function reportProvider(report: string): string | null {
  return ANALYTICS_REPORTS[report] ?? null;
}

export function toCapabilities(rows: LedgerRow[], environment: string, snapshot: Snapshot, generatedAt: string) {
  const earliest = rows.reduce<string | null>((min, row) => (!min || row.occurred_at < min ? row.occurred_at : min), null);
  return {
    ...envelope(environment, snapshot, generatedAt),
    product_name: PRODUCT_NAME,
    api_version: "1.0.0" as const,
    formula_versions: [FORMULA_VERSION],
    fx_policy_version: FX_POLICY_VERSION,
    timezone: TIMEZONE,
    reporting_currency: "GBP" as const,
    supported_bases: ["purchase"],
    datasets: {
      finance: true,
      subscriptions: true,
      operations: true,
      analytics: Object.fromEntries(Object.keys(ANALYTICS_REPORTS).map((report) => [report, false])),
    },
    earliest_data_at: earliest,
    ...(earliest ? {} : { earliest_data_reason: "no_sales_recorded" }),
    limits: { max_range_days: MAX_RANGE_DAYS, max_page_size: MAX_PAGE_SIZE },
    configured_sources: ["revolut"],
    warnings: FINANCE_WARNINGS,
  };
}

export function toHealth(environment: string, snapshot: Snapshot, generatedAt: string) {
  return {
    ...envelope(environment, snapshot, generatedAt),
    status: "ok" as const,
    // Records are written in the same transaction as the order, so there is no import to lag.
    sources: [
      {
        source: "revolut",
        status: "ok" as const,
        last_successful_sync_at: snapshot.dataAsOf,
        covered_through: snapshot.dataAsOf,
        lag_seconds: 0,
      },
    ],
  };
}

export function unsupportedAnalytics(input: {
  provider: string;
  report: string;
  from: string;
  to: string;
  limit: number;
  environment: string;
  snapshot: Snapshot;
  generatedAt: string;
}) {
  return {
    ...envelope(input.environment, input.snapshot, input.generatedAt),
    provider: input.provider,
    report: input.report,
    availability: "unsupported" as const,
    reason: "provider_not_configured",
    data_state: "unsupported" as const,
    source_timezone: input.provider === "gsc" ? "America/Los_Angeles" : TIMEZONE,
    coverage: { status: "missing", missing: [input.provider] },
    posting: false as const,
    ...(input.report === "ga4_period_unique_users" ? { must_not_sum_daily_uniques: true } : {}),
    rows: [],
    page: { limit: input.limit, has_more: false, next_cursor: null, complete_property_total: false },
    limitations: ["Physics does not export analytics. Business OS reads Google directly. This is not a zero report."],
    period: period(input.from, input.to),
  };
}
