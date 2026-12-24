import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  entitlementToPlan,
  reconcileFromEvent,
  parseRevenueCatEvent,
  type RCEvent,
  type RCEventType,
} from "@/lib/billing/revenuecat";
import type { RawBilling } from "@/lib/billing/snapshot";
import { allowanceFor } from "@/lib/billing/plans";

const NOW = new Date("2026-07-21T00:00:00.000Z");
const EXPIRY_MS = Date.UTC(2026, 7, 21); // 2026-08-21
const UID = "11111111-1111-4111-8111-111111111111";

function currentRow(over: Partial<RawBilling & { provider: string }> = {}): RawBilling & { provider: string } {
  return {
    plan: "free",
    status: "active",
    provider: "revolut",
    tokens_allowance: 0,
    tokens_used: 0,
    free_questions_used: 0,
    cycle_end: "2026-07-01T00:00:00.000Z",
    next_charge_at: null,
    canceled_at: null,
    ...over,
  };
}

function event(type: RCEventType, over: Partial<RCEvent> = {}): RCEvent {
  return {
    id: "evt_1",
    type,
    appUserId: UID,
    entitlementIds: ["pro"],
    expirationAtMs: EXPIRY_MS,
    environment: "PRODUCTION",
    ...over,
  };
}

describe("entitlementToPlan", () => {
  it("pro wins over starter", () => {
    expect(entitlementToPlan(["pro", "starter"])).toBe("pro");
  });
  it("starter when only starter", () => {
    expect(entitlementToPlan(["starter"])).toBe("starter");
  });
  it("free when none active", () => {
    expect(entitlementToPlan([])).toBe("free");
  });
  it("ignores unknown entitlements", () => {
    expect(entitlementToPlan(["premium", "starter"])).toBe("starter");
  });
});

describe("reconcileFromEvent", () => {
  it("INITIAL_PURCHASE (pro) → provider apple, pro active, fresh period", () => {
    const mut = reconcileFromEvent(currentRow(), event("INITIAL_PURCHASE"), NOW);
    expect(mut).toMatchObject({
      provider: "apple",
      plan: "pro",
      status: "active",
      tokens_allowance: allowanceFor("pro"),
      tokens_used: 0,
      canceled_at: null,
      next_charge_at: null,
    });
    expect(mut.apple_expires_at).toBe(new Date(EXPIRY_MS).toISOString());
    expect(mut.cycle_end).toBe(new Date(EXPIRY_MS).toISOString());
  });

  it("TRIAL_STARTED is treated as an active period", () => {
    const mut = reconcileFromEvent(currentRow(), event("TRIAL_STARTED", { entitlementIds: ["starter"] }), NOW);
    expect(mut.plan).toBe("starter");
    expect(mut.status).toBe("active");
    expect(mut.tokens_allowance).toBe(allowanceFor("starter"));
  });

  it("RENEWAL resets tokens_used to 0", () => {
    const mut = reconcileFromEvent(
      currentRow({ plan: "pro", provider: "apple", tokens_allowance: allowanceFor("pro"), tokens_used: 1_234_567 }),
      event("RENEWAL"),
      NOW,
    );
    expect(mut.tokens_used).toBe(0);
    expect(mut.status).toBe("active");
  });

  // The subscriber can fire these at will (auto-renew off and on, a scheduled
  // plan change), so they must not hand out a fresh allowance.
  it.each(["UNCANCELLATION", "PRODUCT_CHANGE", "SUBSCRIPTION_EXTENDED"] as const)(
    "%s keeps tokens_used and the cycle start",
    (type) => {
      const mut = reconcileFromEvent(
        currentRow({ plan: "pro", provider: "apple", status: "canceled", tokens_allowance: allowanceFor("pro"), tokens_used: 2_300_000 }),
        event(type),
        NOW,
      );
      expect(mut).not.toHaveProperty("tokens_used");
      expect(mut).not.toHaveProperty("free_questions_used");
      expect(mut).not.toHaveProperty("cycle_start");
      expect(mut).toMatchObject({ provider: "apple", plan: "pro", status: "active", canceled_at: null });
      expect(mut.cycle_end).toBe(new Date(EXPIRY_MS).toISOString());
    },
  );

  it("PRODUCT_CHANGE to a bigger plan raises the allowance without resetting usage", () => {
    const mut = reconcileFromEvent(
      currentRow({ plan: "starter", provider: "apple", tokens_allowance: allowanceFor("starter"), tokens_used: 900_000 }),
      event("PRODUCT_CHANGE", { entitlementIds: ["pro"] }),
      NOW,
    );
    expect(mut.tokens_allowance).toBe(allowanceFor("pro"));
    expect(mut).not.toHaveProperty("tokens_used");
  });

  it("an active event with no known entitlement changes nothing", () => {
    const row = currentRow({ plan: "pro", provider: "apple", tokens_allowance: allowanceFor("pro") });
    expect(reconcileFromEvent(row, event("RENEWAL", { entitlementIds: [] }), NOW)).toEqual({});
    expect(reconcileFromEvent(row, event("UNCANCELLATION", { entitlementIds: ["unknown"] }), NOW)).toEqual({});
  });

  // A plan since bought on the web belongs to Revolut; stray Apple events
  // (a late expiry of the old App Store subscription) must leave it alone.
  it.each(["CANCELLATION", "EXPIRATION", "REFUND", "BILLING_ISSUE"] as const)(
    "%s does not touch a web-billed row",
    (type) => {
      const mut = reconcileFromEvent(
        currentRow({ plan: "pro", provider: "revolut", tokens_allowance: allowanceFor("pro") }),
        event(type),
        NOW,
      );
      expect(mut).toEqual({});
    },
  );

  it("a refunded CANCELLATION (cancel_reason CUSTOMER_SUPPORT) removes access at once", () => {
    const mut = reconcileFromEvent(
      currentRow({ plan: "pro", provider: "apple", cycle_end: "2026-08-21T00:00:00.000Z" }),
      event("CANCELLATION", { cancelReason: "CUSTOMER_SUPPORT" }),
      NOW,
    );
    expect(mut).toMatchObject({ plan: "free", status: "canceled", tokens_allowance: 0 });
  });

  it("CANCELLATION keeps the plan + expiry, sets canceled_at", () => {
    const mut = reconcileFromEvent(
      currentRow({ plan: "pro", provider: "apple", cycle_end: "2026-08-21T00:00:00.000Z" }),
      event("CANCELLATION"),
      NOW,
    );
    expect(mut.status).toBe("canceled");
    expect(mut.canceled_at).toBe(NOW.toISOString());
    // access continues to expiry — plan / cycle_end must not be touched
    expect(mut).not.toHaveProperty("plan");
    expect(mut).not.toHaveProperty("cycle_end");
    expect(mut).not.toHaveProperty("apple_expires_at");
  });

  it("EXPIRATION → free, zero allowance, canceled", () => {
    const mut = reconcileFromEvent(
      currentRow({ plan: "pro", provider: "apple", tokens_allowance: allowanceFor("pro") }),
      event("EXPIRATION"),
      NOW,
    );
    expect(mut).toMatchObject({ plan: "free", status: "canceled", tokens_allowance: 0, tokens_used: 0 });
  });

  it("a late EXPIRATION of an earlier period leaves a renewed plan alone", () => {
    const row = {
      ...currentRow({ plan: "pro", provider: "apple", tokens_allowance: allowanceFor("pro") }),
      apple_expires_at: new Date(EXPIRY_MS).toISOString(),
    };
    expect(reconcileFromEvent(row, event("EXPIRATION", { expirationAtMs: EXPIRY_MS - 86_400_000 }), NOW)).toEqual({});
    expect(reconcileFromEvent(row, event("EXPIRATION"), NOW)).toMatchObject({ plan: "free" });
  });

  it("REFUND → free / canceled", () => {
    const mut = reconcileFromEvent(currentRow({ plan: "pro", provider: "apple" }), event("REFUND"), NOW);
    expect(mut.plan).toBe("free");
    expect(mut.status).toBe("canceled");
  });

  it("BILLING_ISSUE → past_due (live dunning state)", () => {
    const mut = reconcileFromEvent(currentRow({ plan: "pro", provider: "apple" }), event("BILLING_ISSUE"), NOW);
    expect(mut.plan).toBe("free");
    expect(mut.status).toBe("past_due");
  });
});

describe("parseRevenueCatEvent", () => {
  it("parses a well-formed initial_purchase envelope", () => {
    const parsed = parseRevenueCatEvent({
      event: {
        id: "evt_9",
        type: "INITIAL_PURCHASE",
        app_user_id: UID,
        entitlement_ids: ["pro"],
        expiration_at_ms: EXPIRY_MS,
        environment: "PRODUCTION",
      },
    });
    expect(parsed).toMatchObject({ id: "evt_9", type: "INITIAL_PURCHASE", appUserId: UID, environment: "PRODUCTION" });
    expect(parsed?.entitlementIds).toEqual(["pro"]);
  });

  it("tolerates the nested app.environment shape and string expiry", () => {
    const parsed = parseRevenueCatEvent({
      event: {
        id: "evt_10",
        type: "RENEWAL",
        original_app_user_id: UID,
        entitlement_id: "starter",
        expiration_at_ms: String(EXPIRY_MS),
        app: { environment: "SANDBOX" },
      },
    });
    expect(parsed?.environment).toBe("SANDBOX");
    expect(parsed?.entitlementIds).toEqual(["starter"]);
    expect(parsed?.expirationAtMs).toBe(EXPIRY_MS);
  });

  it("reads cancel_reason", () => {
    const ev = parseRevenueCatEvent({
      event: { id: "e9", type: "CANCELLATION", app_user_id: UID, cancel_reason: "CUSTOMER_SUPPORT" },
    });
    expect(ev?.cancelReason).toBe("CUSTOMER_SUPPORT");
  });

  it("returns null for unhandled event types", () => {
    expect(parseRevenueCatEvent({ event: { id: "e", type: "TEST", app_user_id: UID } })).toBeNull();
  });

  it("returns null when id or app_user_id is missing", () => {
    expect(parseRevenueCatEvent({ event: { type: "RENEWAL", app_user_id: UID } })).toBeNull();
    expect(parseRevenueCatEvent({ event: { id: "e", type: "RENEWAL" } })).toBeNull();
  });
});

// --- applyRevenueCatEvent: a database error must reach RevenueCat as a retry --
describe("applyRevenueCatEvent", () => {
  type Reply = { data: unknown; error: { message: string } | null };
  /** Just enough of the client: one reply for the read, one for the claim. */
  function fakeDb(read: Reply, claim: Reply) {
    const update = vi.fn(() => ({ eq: async () => ({ error: null }) }));
    const db = {
      from: (table: string) =>
        table === "user_billing"
          ? { select: () => ({ eq: () => ({ maybeSingle: async () => read }) }), update }
          : { upsert: () => ({ select: async () => claim }) },
    };
    return { db: db as unknown as SupabaseClient, update };
  }
  const args = { appUserId: UID, event: event("INITIAL_PURCHASE"), now: NOW };
  const failed: Reply = { data: null, error: { message: "timeout" } };
  const claimed: Reply = { data: [{ event_id: "evt_1" }], error: null };

  it("throws when the row cannot be read", async () => {
    await expect(applyRevenueCatEvent(fakeDb(failed, claimed).db, args)).rejects.toThrow("read failed");
  });

  it("throws when the claim cannot be written", async () => {
    const { db, update } = fakeDb({ data: currentRow(), error: null }, failed);
    await expect(applyRevenueCatEvent(db, args)).rejects.toThrow("claim failed");
    expect(update).not.toHaveBeenCalled();
  });

  it("still reports unknown, duplicate and applied", async () => {
    const row: Reply = { data: currentRow(), error: null };
    expect(await applyRevenueCatEvent(fakeDb({ data: null, error: null }, claimed).db, args)).toBe("unknown");
    expect(await applyRevenueCatEvent(fakeDb(row, { data: [], error: null }).db, args)).toBe("duplicate");
    const ok = fakeDb(row, claimed);
    expect(await applyRevenueCatEvent(ok.db, args)).toBe("applied");
    expect(ok.update).toHaveBeenCalledOnce();
  });
});

// --- Route-level: auth + environment gate ------------------------------------
const { getServiceClient } = vi.hoisted(() => ({ getServiceClient: vi.fn() }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({ getServiceClient }));

import { POST } from "@/app/api/billing/revenuecat/route";
import { applyRevenueCatEvent } from "@/lib/billing/db-port";
import type { SupabaseClient } from "@supabase/supabase-js";

function makeReq(body: unknown, auth?: string): Request {
  return new Request("http://localhost/api/billing/revenuecat", {
    method: "POST",
    headers: { "content-type": "application/json", ...(auth ? { authorization: auth } : {}) },
    body: JSON.stringify(body),
  });
}

describe("POST /api/billing/revenuecat", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.REVENUECAT_WEBHOOK_AUTH = "test-secret";
    process.env.REVENUECAT_ENV = "production";
  });

  it("401s on a missing Authorization header", async () => {
    const res = await POST(makeReq({ event: {} }));
    expect(res.status).toBe(401);
    expect(getServiceClient).not.toHaveBeenCalled();
  });

  it("401s on a wrong Authorization header", async () => {
    const res = await POST(makeReq({ event: {} }, "wrong-secret"));
    expect(res.status).toBe(401);
    expect(getServiceClient).not.toHaveBeenCalled();
  });

  it("500s when the webhook secret is not configured", async () => {
    delete process.env.REVENUECAT_WEBHOOK_AUTH;
    const res = await POST(makeReq({ event: {} }, "anything"));
    expect(res.status).toBe(500);
  });

  it("skips (200) a SANDBOX event on a production deployment without touching the DB", async () => {
    const res = await POST(
      makeReq(
        {
          event: {
            id: "evt_sb",
            type: "INITIAL_PURCHASE",
            app_user_id: UID,
            entitlement_ids: ["pro"],
            expiration_at_ms: EXPIRY_MS,
            environment: "SANDBOX",
          },
        },
        "test-secret",
      ),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true, skipped: true });
    expect(getServiceClient).not.toHaveBeenCalled();
  });
});
