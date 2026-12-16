// What one answer takes from a paid plan's monthly allowance.
//
// `user_billing.tokens_allowance` and `tokens_used` are cost units now, not
// tokens: 1 unit = 2 micro-dollars of real AI cost (see lib/ask/cost.ts). The
// column names are kept. With this scale the allowances already stored need no
// migration: starter's 750,000 units are $1.50 a month, and the legacy pro
// plan's 2,300,000 units are $4.60.
export const MICROS_PER_UNIT = 2;

/** Cost units to charge for a cost in micro-dollars, rounded up. */
export function chargeUnits(costMicros: number): number {
  if (!Number.isFinite(costMicros) || costMicros <= 0) return 0;
  return Math.ceil(costMicros / MICROS_PER_UNIT);
}
