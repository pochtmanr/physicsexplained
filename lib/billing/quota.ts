import type { PlanId } from "./plans";

export interface BillingRow {
  plan: PlanId;
  status: "active" | "past_due" | "canceled";
  tokens_allowance: number;
  tokens_used: number;
  free_questions_used: number;
  cycle_end: string;
}

export type QuotaReason = "free_quota_exhausted" | "tokens_exhausted" | "past_due";

/**
 * How long a paid, active row may run past cycle_end while its renewal is in
 * flight. After this the renewal is treated as not having happened.
 */
export const RENEWAL_GRACE_MS = 48 * 60 * 60 * 1000;

export function checkQuota(
  row: BillingRow,
  now: Date = new Date(),
): { ok: true } | { ok: false; reason: QuotaReason } {
  if (row.status === "past_due") return { ok: false, reason: "past_due" };

  if (row.plan === "free") {
    // Monthly reset: once cycle_end passes, last month's usage no longer
    // counts. The row itself is reset lazily (stream route) and by the daily
    // billing-renew sweep; don't block on the stale counter in between.
    if (new Date(row.cycle_end).getTime() <= now.getTime()) return { ok: true };
    if (row.free_questions_used >= 3) return { ok: false, reason: "free_quota_exhausted" };
    return { ok: true };
  }

  const lapsedMs = now.getTime() - new Date(row.cycle_end).getTime();

  // Paid + active past cycle_end: the renewal may not have landed yet (cron →
  // provider → webhook), so don't block on last cycle's tokens_used. Only for a
  // short grace: a row that stays lapsed was never renewed (no saved card, a
  // lost webhook, a missed Apple expiry) and must not run unmetered for good.
  if (row.status === "active" && lapsedMs >= 0) {
    return lapsedMs <= RENEWAL_GRACE_MS ? { ok: true } : { ok: false, reason: "past_due" };
  }

  // Canceled keeps access until cycle_end, not after. The stream route and the
  // billing-renew sweep move such a row to the free plan; this is the backstop.
  if (row.status === "canceled" && lapsedMs >= 0) {
    return { ok: false, reason: "tokens_exhausted" };
  }

  if (row.tokens_used >= row.tokens_allowance) return { ok: false, reason: "tokens_exhausted" };
  return { ok: true };
}
