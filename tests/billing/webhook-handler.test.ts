import { describe, it, expect, vi } from "vitest";
import { applyWebhookEvent, type WebhookEvent, type DbPort } from "@/lib/billing/webhook-handler";

function makeDb(overrides: Partial<DbPort> = {}): DbPort {
  return {
    getOrder: vi.fn().mockResolvedValue(null),
    updateOrderState: vi.fn().mockResolvedValue(undefined),
    activatePlan: vi.fn().mockResolvedValue(undefined),
    markPastDue: vi.fn().mockResolvedValue(undefined),
    adoptRenewalOrder: vi.fn().mockResolvedValue(null),
    ...overrides,
  };
}

const completedEvent: WebhookEvent = {
  type: "ORDER_COMPLETED",
  orderId: "ord_1",
  externalRef: "user:u1:xyz",
  payload: { customer_id: "cus_1", payment_method_token: "tok_1" },
};

describe("applyWebhookEvent", () => {
  it("ignores if order not found", async () => {
    const db = makeDb({ getOrder: vi.fn().mockResolvedValue(null) });
    await applyWebhookEvent(completedEvent, db);
    expect(db.activatePlan).not.toHaveBeenCalled();
  });

  it("completes first payment: sets state and activates plan", async () => {
    const db = makeDb({
      getOrder: vi.fn().mockResolvedValue({ user_id: "u1", plan: "starter", state: "pending" }),
    });
    await applyWebhookEvent(completedEvent, db);
    expect(db.updateOrderState).toHaveBeenCalledWith("ord_1", "completed");
    expect(db.activatePlan).toHaveBeenCalledWith({
      userId: "u1", plan: "starter",
      revolutCustomerId: "cus_1", revolutToken: "tok_1",
    });
  });

  it("is idempotent: already-completed order is a no-op", async () => {
    const db = makeDb({
      getOrder: vi.fn().mockResolvedValue({ user_id: "u1", plan: "pro", state: "completed" }),
    });
    await applyWebhookEvent(completedEvent, db);
    expect(db.updateOrderState).not.toHaveBeenCalled();
    expect(db.activatePlan).not.toHaveBeenCalled();
  });

  it("on a failed renewal order, marks past_due", async () => {
    const db = makeDb({
      getOrder: vi.fn().mockResolvedValue({ user_id: "u1", plan: "pro", state: "pending" }),
    });
    await applyWebhookEvent(
      { type: "ORDER_FAILED", orderId: "ord_1", externalRef: "renew:u1:2026-12-16", payload: {} },
      db,
    );
    expect(db.updateOrderState).toHaveBeenCalledWith("ord_1", "failed");
    expect(db.markPastDue).toHaveBeenCalledWith("u1");
  });

  // An abandoned or declined checkout must not lock the account: a paying
  // user keeps the plan they have, a free user keeps the free tier.
  it.each(["ORDER_FAILED", "ORDER_CANCELLED"] as const)(
    "on %s for a first checkout, fails the order but leaves the account alone",
    async (type) => {
      const db = makeDb({
        getOrder: vi.fn().mockResolvedValue({ user_id: "u1", plan: "pro", state: "pending" }),
      });
      await applyWebhookEvent({ type, orderId: "ord_1", externalRef: "user:u1:xyz", payload: {} }, db);
      await applyWebhookEvent({ type, orderId: "ord_1", externalRef: "", payload: {} }, db);
      expect(db.updateOrderState).toHaveBeenCalledWith("ord_1", "failed");
      expect(db.markPastDue).not.toHaveBeenCalled();
    },
  );

  // A database error while activating must surface (5xx, provider retries)
  // and must leave the order pending so the retry is not skipped as done.
  it("does not mark the order completed when activating the plan fails", async () => {
    const db = makeDb({
      getOrder: vi.fn().mockResolvedValue({ user_id: "u1", plan: "pro", state: "pending" }),
      activatePlan: vi.fn().mockRejectedValue(new Error("db down")),
    });
    await expect(applyWebhookEvent(completedEvent, db)).rejects.toThrow("db down");
    expect(db.updateOrderState).not.toHaveBeenCalled();
  });

  // C2: a replayed/out-of-order FAILED or CANCELLED event that arrives AFTER
  // the COMPLETED event must not undo the activation — success wins.
  it("does not flip completed order to failed when ORDER_FAILED replays", async () => {
    const db = makeDb({
      getOrder: vi.fn().mockResolvedValue({ user_id: "u1", plan: "pro", state: "completed" }),
    });
    await applyWebhookEvent(
      { type: "ORDER_FAILED", orderId: "ord_1", externalRef: "u", payload: {} },
      db,
    );
    expect(db.updateOrderState).not.toHaveBeenCalled();
    expect(db.markPastDue).not.toHaveBeenCalled();
  });

  it("does not flip completed order to failed when ORDER_CANCELLED replays", async () => {
    const db = makeDb({
      getOrder: vi.fn().mockResolvedValue({ user_id: "u1", plan: "pro", state: "completed" }),
    });
    await applyWebhookEvent(
      { type: "ORDER_CANCELLED", orderId: "ord_1", externalRef: "u", payload: {} },
      db,
    );
    expect(db.updateOrderState).not.toHaveBeenCalled();
    expect(db.markPastDue).not.toHaveBeenCalled();
  });
});

// billing-renew records a renewal under its `renew:<user>:<date>` reference
// before it asks Revolut for the order, and writes the real order id
// afterwards. If that second write is lost, the event still has to find the
// row, or a charged customer ends up past due (audit L1).
describe("applyWebhookEvent: renewal recorded under its reference", () => {
  const renewalCompleted: WebhookEvent = {
    type: "ORDER_COMPLETED",
    orderId: "ord_real",
    externalRef: "renew:u1:2026-12-16",
    payload: {},
  };

  it("adopts the order id and activates the plan", async () => {
    const adopt = vi.fn().mockResolvedValue({ user_id: "u1", plan: "pro", state: "pending" });
    const db = makeDb({ adoptRenewalOrder: adopt });
    await applyWebhookEvent(renewalCompleted, db);
    expect(adopt).toHaveBeenCalledWith("renew:u1:2026-12-16", "ord_real");
    expect(db.activatePlan).toHaveBeenCalledWith(expect.objectContaining({ userId: "u1", plan: "pro" }));
    expect(db.updateOrderState).toHaveBeenCalledWith("ord_real", "completed");
  });

  it("a payment that lands after the run gave up still activates the plan", async () => {
    const db = makeDb({
      adoptRenewalOrder: vi.fn().mockResolvedValue({ user_id: "u1", plan: "pro", state: "failed" }),
    });
    await applyWebhookEvent(renewalCompleted, db);
    expect(db.activatePlan).toHaveBeenCalled();
    expect(db.updateOrderState).toHaveBeenCalledWith("ord_real", "completed");
  });

  it("does not look up by reference when the order id is already known", async () => {
    const adopt = vi.fn();
    const db = makeDb({
      getOrder: vi.fn().mockResolvedValue({ user_id: "u1", plan: "pro", state: "pending" }),
      adoptRenewalOrder: adopt,
    });
    await applyWebhookEvent(renewalCompleted, db);
    expect(adopt).not.toHaveBeenCalled();
  });

  it("never looks up a checkout order by reference", async () => {
    const adopt = vi.fn();
    const db = makeDb({ adoptRenewalOrder: adopt });
    await applyWebhookEvent(completedEvent, db);
    expect(adopt).not.toHaveBeenCalled();
    expect(db.activatePlan).not.toHaveBeenCalled();
  });

  it("ignores a renewal event with no recorded row", async () => {
    const db = makeDb({ adoptRenewalOrder: vi.fn().mockResolvedValue(null) });
    await applyWebhookEvent(renewalCompleted, db);
    expect(db.activatePlan).not.toHaveBeenCalled();
    expect(db.updateOrderState).not.toHaveBeenCalled();
  });
});
