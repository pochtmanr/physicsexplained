// Deploy:
//   supabase functions deploy billing-renew --no-verify-jwt
//   supabase secrets set REVOLUT_ENV=production REVOLUT_API_KEY=sk_prod_... BILLING_RENEW_SECRET=<long random>
//
// Schedule: once a day at 03:00 UTC. The caller MUST send the secret, or the
// function refuses to run:
//   curl -fsS -X POST -H "x-cron-secret: $BILLING_RENEW_SECRET" <functions-url>/billing-renew
//
// The function URL is public and JWT verification is off (the anon key is a
// valid JWT anyway), so the shared secret is the only thing between the
// internet and a run that charges customers' saved cards.
//
// Env (set via `supabase secrets set`):
//   REVOLUT_ENV, REVOLUT_API_KEY, BILLING_RENEW_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.103.0";
import { renewOne, type DueRow, type RenewPorts, type RenewResult } from "./renew.ts";

function mustEnv(name: string): string {
  const v = Deno.env.get(name);
  if (!v) throw new Error(`Missing env var ${name}`);
  return v;
}

const REVOLUT_ENV = mustEnv("REVOLUT_ENV");
if (REVOLUT_ENV !== "sandbox" && REVOLUT_ENV !== "production") {
  throw new Error(`REVOLUT_ENV must be "sandbox" or "production", got "${REVOLUT_ENV}"`);
}
const REVOLUT_API_BASE =
  REVOLUT_ENV === "production"
    ? "https://merchant.revolut.com/api"
    : "https://sandbox-merchant.revolut.com/api";
const REVOLUT_API_KEY = mustEnv("REVOLUT_API_KEY");
const BILLING_RENEW_SECRET = mustEnv("BILLING_RENEW_SECRET");

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

/** Compare via digests so the time taken does not depend on where the strings differ. */
async function secretMatches(given: string | null): Promise<boolean> {
  if (!given) return false;
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(given)),
    crypto.subtle.digest("SHA-256", enc.encode(BILLING_RENEW_SECRET)),
  ]);
  const x = new Uint8Array(a), y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

async function createRenewalOrder(amountCents: number, externalRef: string, token: string) {
  const res = await fetch(`${REVOLUT_API_BASE}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${REVOLUT_API_KEY}`,
      "Revolut-Api-Version": "2024-09-01",
    },
    body: JSON.stringify({
      amount: amountCents,
      currency: "USD",
      capture_mode: "automatic",
      merchant_order_data: { reference: externalRef },
      payment_method: { type: "token", id: token },
    }),
  });
  if (!res.ok) throw new Error(`Revolut ${res.status}: ${await res.text()}`);
  return (await res.json()) as { id: string; token: string; state: string };
}

// Returns ISO string for fromIso + 1 month.
function addOneMonthIso(fromIso: string): string {
  const d = new Date(fromIso);
  d.setMonth(d.getMonth() + 1);
  return d.toISOString();
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  if (!(await secretMatches(req.headers.get("x-cron-secret")))) return json({ error: "unauthorized" }, 401);

  const db = createClient(mustEnv("SUPABASE_URL"), mustEnv("SUPABASE_SERVICE_ROLE_KEY"));

  // A: Sweep canceled subscriptions past their cycle_end → downgrade to free.
  // provider='revolut' only: Apple rows are owned by the RevenueCat webhook,
  // which downgrades them on EXPIRATION — the Revolut cron must never touch them.
  const nowIso = new Date().toISOString();
  await db.from("user_billing").update({
    plan: "free", tokens_allowance: 0, tokens_used: 0, free_questions_used: 0,
    status: "active", revolut_token: null, next_charge_at: null,
  }).eq("status", "canceled").eq("provider", "revolut").lte("cycle_end", nowIso);

  // A1: A plan granted from Business OS (provider='manual') ends at cycle_end,
  // the grant's end date. Move it back to the free plan, as a fresh free
  // cycle, before A3 could mark it past_due. Nothing is charged for it.
  await db.from("user_billing").update({
    plan: "free", status: "active", provider: "revolut", tokens_allowance: 0, tokens_used: 0,
    free_questions_used: 0, next_charge_at: null, cycle_start: nowIso, cycle_end: addOneMonthIso(nowIso),
  }).eq("provider", "manual").lte("cycle_end", nowIso);

  // A2: Roll lapsed free-plan cycles — the 3-question allowance renews monthly.
  // (The stream route also does this lazily on the next question; the sweep
  // keeps usage meters fresh for users who don't ask.)
  await db.from("user_billing").update({
    free_questions_used: 0, cycle_start: nowIso, cycle_end: addOneMonthIso(nowIso),
  }).eq("plan", "free").lte("cycle_end", nowIso);

  // A3: A paid row still "active" two days past cycle_end was never renewed
  // (no saved card, a renewal order that never settled, a missed Apple expiry
  // event). Mark it past_due so it stops reading as a paid plan. Both
  // providers. The 48 h matches RENEWAL_GRACE_MS in lib/billing/quota.ts,
  // which already blocks such a row in the tutor.
  const graceIso = new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString();
  await db.from("user_billing").update({ status: "past_due" })
    .eq("status", "active").neq("plan", "free").lte("cycle_end", graceIso);

  // H1: Load plan prices from the DB (single source of truth shared with
  // the Next.js app). lib/billing/plans.ts carries a comment that ties
  // priceCents values to this table's seed rows.
  const { data: planRows, error: planErr } = await db
    .from("billing_plans")
    .select("plan,amount_cents");
  if (planErr || !planRows) {
    console.error("[billing-renew] plan price lookup failed", planErr?.message);
    return json({ error: "plan_price_lookup_failed" }, 500);
  }
  const priceByPlan: Record<string, number> = {};
  for (const row of planRows) priceByPlan[row.plan as string] = row.amount_cents as number;

  // B: Renew active paid subs whose next_charge_at has passed.
  // provider='revolut' only: an Apple sub must never be sent to Revolut /orders
  // — Apple auto-renews it and RevenueCat reports the outcome via the webhook.
  const { data: due } = await db
    .from("user_billing")
    .select("user_id,plan,revolut_token,next_charge_at")
    .eq("status", "active")
    .neq("plan", "free")
    .eq("provider", "revolut")
    .lte("next_charge_at", nowIso);

  const ports: RenewPorts = {
    // Claim the row BEFORE anything else: move next_charge_at forward in a
    // single conditional UPDATE. If two runs overlap, only one of them matches
    // the old due date.
    async claim(row, nextAtIso) {
      const { data, error } = await db
        .from("user_billing")
        .update({ next_charge_at: nextAtIso })
        .eq("user_id", row.user_id)
        .eq("status", "active")
        .eq("provider", "revolut")
        .eq("next_charge_at", row.next_charge_at)
        .select("user_id");
      if (error) throw new Error(`claim_failed: ${error.message}`);
      return Boolean(data && data.length > 0);
    },
    // The reference stands in for the order id until Revolut returns one.
    // revolut_order_id is unique, so a second insert for the same period fails
    // with 23505 and nothing is charged twice.
    async recordPending(ref, row, amountCents) {
      const { error } = await db.from("billing_orders").insert({
        user_id: row.user_id,
        revolut_order_id: ref,
        plan: row.plan,
        amount_cents: amountCents,
        currency: "USD",
        state: "pending",
      });
      if (!error) return "recorded";
      if (error.code === "23505") return "exists";
      throw new Error(error.message);
    },
    createOrder: createRenewalOrder,
    async attachOrderId(ref, order) {
      const { error } = await db.from("billing_orders")
        .update({ revolut_order_id: order.id, revolut_public_id: order.token })
        .eq("revolut_order_id", ref);
      if (error) throw new Error(error.message);
    },
    async markOrderFailed(ref) {
      await db.from("billing_orders").update({ state: "failed" })
        .eq("revolut_order_id", ref).eq("state", "pending");
    },
    // provider='revolut' here too, so an Apple row can never be flipped to
    // past_due by the Revolut cron.
    async markPastDue(userId, dueAt) {
      await db.from("user_billing").update({ status: "past_due", next_charge_at: dueAt })
        .eq("user_id", userId).eq("provider", "revolut").eq("status", "active");
    },
    async releaseClaim(userId, dueAt) {
      await db.from("user_billing").update({ next_charge_at: dueAt })
        .eq("user_id", userId).eq("provider", "revolut");
    },
  };

  const nextAtIso = addOneMonthIso(nowIso);
  const results: RenewResult[] = [];
  for (const row of (due ?? []) as DueRow[]) {
    try {
      results.push(await renewOne(row, priceByPlan[row.plan], nextAtIso, ports));
    } catch (e) {
      results.push({ userId: row.user_id, outcome: "failed", note: (e as Error).message });
    }
  }

  // Details go to the function log; the response carries counts only.
  const failed = results.filter((r) => r.outcome === "failed");
  for (const f of failed) console.error("[billing-renew] renewal failed", f);
  for (const r of results) {
    if (r.outcome === "charged" && r.note) console.error("[billing-renew] renewal needs the webhook to reconcile", r);
  }
  return json({
    processed: results.length,
    charged: results.filter((r) => r.outcome === "charged").length,
    skipped: results.filter((r) => r.outcome === "skipped").length,
    failed: failed.length,
  });
});
