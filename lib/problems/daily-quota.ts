// lib/problems/daily-quota.ts
//
// The "per day" counters on user_billing (problem_diagnoses_used_today,
// problem_ocr_used_today) belong to the UTC day in problem_usage_day. The
// increment functions in migration 0026 start again from zero when that day
// is not today; a read must apply the same rule, because a row is only
// rewritten on its next increment.

/** The UTC calendar day of `now`, as Postgres prints a `date`: YYYY-MM-DD. */
export function utcDay(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

/** What a stored counter is worth today: zero unless it was written today (UTC). */
export function usedToday(
  count: number | null | undefined,
  storedDay: string | null | undefined,
  now: Date = new Date(),
): number {
  if (!storedDay || storedDay !== utcDay(now)) return 0;
  return count ?? 0;
}
