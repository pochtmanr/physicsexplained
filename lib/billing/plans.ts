export type PlanId = "free" | "starter" | "pro";

export interface Plan {
  id: PlanId;
  label: string;
  priceCents: number;
  currency: "USD";
  /**
   * Monthly Ask allowance in cost units, not tokens: 1 unit = 2 micro-dollars
   * of AI cost (lib/ask/pricing.ts). The name is kept because it mirrors the
   * user_billing.tokens_allowance column.
   */
  tokensAllowance: number;
  freeQuestions: number;
  blurb: string;
}

// =============================================================================
// IMPORTANT — MIRROR THE PRICE FIELDS IN THE DATABASE.
//
// The authoritative price source is the `public.billing_plans` table
// (seeded in supabase/migrations/0008_billing_plans.sql). The Deno edge
// function supabase/functions/billing-renew/index.ts reads the price from
// that table at runtime (it can't import this file). If you change a
// priceCents value here, you MUST also update the billing_plans row,
// preferably by editing migration 0008 and re-applying it in dev, and
// adding a new follow-up migration for prod.
//
// The test in tests/billing/plans.test.ts guards against drift between
// priceCents below and the seed rows in migration 0008.
// =============================================================================
//
// One paid plan is sold: `starter`, shown as "Pro". The `pro` id is the former
// $20 plan. It is not sold any more, but its subscribers keep it and it keeps
// renewing, so both ids stay valid everywhere a plan is read.
export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free",
    label: "Free",
    priceCents: 0,
    currency: "USD",
    tokensAllowance: 0,
    freeQuestions: 3,
    blurb: "3 questions per month · Claude Sonnet",
  },
  starter: {
    id: "starter",
    label: "Pro",
    priceCents: 600,
    currency: "USD",
    tokensAllowance: 750_000,
    freeQuestions: 0,
    blurb: "A monthly allowance for long, worked answers",
  },
  pro: {
    id: "pro",
    label: "Pro (legacy)",
    priceCents: 2000,
    currency: "USD",
    tokensAllowance: 2_300_000,
    freeQuestions: 0,
    blurb: "Larger monthly allowance · no longer offered",
  },
};

/** The paid plans a new checkout may buy. */
export const SELLABLE_PLANS: readonly PlanId[] = ["starter"];

export function isSellable(id: PlanId): boolean {
  return SELLABLE_PLANS.includes(id);
}

export function getPlan(id: PlanId): Plan {
  const p = PLANS[id];
  if (!p) throw new Error(`Unknown plan id: ${id}`);
  return p;
}

export function allowanceFor(id: PlanId): number {
  return PLANS[id].tokensAllowance;
}
