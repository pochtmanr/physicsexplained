import { describe, it, expect, vi } from "vitest";
import {
  renewOne, renewalRef, type RenewPorts, type DueRow,
} from "../../supabase/functions/billing-renew/renew";

const row: DueRow = {
  user_id: "u1", plan: "pro", revolut_token: "pm_1", next_charge_at: "2026-12-16T03:00:00.000Z",
};
const REF = "renew:u1:2026-12-16";
const NEXT = "2027-01-16T03:00:00.000Z";

function makePorts(over: Partial<RenewPorts> = {}): RenewPorts & { calls: string[] } {
  const calls: string[] = [];
  const step = <T,>(name: string, value: T) => vi.fn(async () => { calls.push(name); return value; });
  return {
    calls,
    claim: step("claim", true),
    recordPending: step("recordPending", "recorded" as const),
    createOrder: step("createOrder", { id: "ord_real", token: "pub_1" }),
    attachOrderId: step("attachOrderId", undefined),
    markOrderFailed: step("markOrderFailed", undefined),
    markPastDue: step("markPastDue", undefined),
    releaseClaim: step("releaseClaim", undefined),
    ...over,
  };
}

describe("renewalRef", () => {
  it("is one reference per user and due date", () => {
    expect(renewalRef("u1", "2026-12-16T03:00:00.000Z")).toBe(REF);
  });
});

describe("renewOne", () => {
  it("records the order before asking Revolut for it", async () => {
    const p = makePorts();
    const r = await renewOne(row, 2000, NEXT, p);
    expect(r).toEqual({ userId: "u1", outcome: "charged" });
    expect(p.calls).toEqual(["claim", "recordPending", "createOrder", "attachOrderId"]);
    expect(p.recordPending).toHaveBeenCalledWith(REF, row, 2000);
    expect(p.createOrder).toHaveBeenCalledWith(2000, REF, "pm_1");
    expect(p.attachOrderId).toHaveBeenCalledWith(REF, { id: "ord_real", token: "pub_1" });
  });

  // Audit L1: the order exists at Revolut and the customer may be charged.
  // Losing the id write must not mark them past due; the webhook finds the
  // row by its reference.
  it("a lost order-id write after the charge is not a failed renewal", async () => {
    const p = makePorts({ attachOrderId: vi.fn(async () => { throw new Error("db down"); }) });
    const r = await renewOne(row, 2000, NEXT, p);
    expect(r).toEqual({ userId: "u1", outcome: "charged", note: "order_id_not_attached" });
    expect(p.markPastDue).not.toHaveBeenCalled();
    expect(p.markOrderFailed).not.toHaveBeenCalled();
    expect(p.releaseClaim).not.toHaveBeenCalled();
  });

  it("does not charge when the order cannot be recorded, and leaves the row due", async () => {
    const p = makePorts({ recordPending: vi.fn(async () => { throw new Error("db down"); }) });
    const r = await renewOne(row, 2000, NEXT, p);
    expect(r.outcome).toBe("failed");
    expect(p.createOrder).not.toHaveBeenCalled();
    expect(p.markPastDue).not.toHaveBeenCalled();
    expect(p.releaseClaim).toHaveBeenCalledWith("u1", row.next_charge_at);
  });

  it("does not charge twice for a period that is already recorded", async () => {
    const p = makePorts({ recordPending: vi.fn(async () => "exists" as const) });
    const r = await renewOne(row, 2000, NEXT, p);
    expect(r).toEqual({ userId: "u1", outcome: "skipped", note: "already_recorded" });
    expect(p.createOrder).not.toHaveBeenCalled();
    expect(p.markPastDue).not.toHaveBeenCalled();
  });

  it("does not charge when another run claimed the row", async () => {
    const p = makePorts({ claim: vi.fn(async () => false) });
    const r = await renewOne(row, 2000, NEXT, p);
    expect(r).toEqual({ userId: "u1", outcome: "skipped", note: "already_claimed" });
    expect(p.recordPending).not.toHaveBeenCalled();
    expect(p.createOrder).not.toHaveBeenCalled();
  });

  it("a refused charge fails the recorded order and puts the account past due", async () => {
    const p = makePorts({ createOrder: vi.fn(async () => { throw new Error("Revolut 422"); }) });
    const r = await renewOne(row, 2000, NEXT, p);
    expect(r).toEqual({ userId: "u1", outcome: "failed", note: "Revolut 422" });
    expect(p.markOrderFailed).toHaveBeenCalledWith(REF);
    expect(p.markPastDue).toHaveBeenCalledWith("u1", row.next_charge_at);
  });

  // No card on file means no renewal can ever land, so there is nothing to
  // wait for: the paid period is over and the account is past due at once.
  it("a row with no saved card is past due at once, with nothing claimed or charged", async () => {
    const p = makePorts();
    const r = await renewOne({ ...row, revolut_token: null }, 2000, NEXT, p);
    expect(r).toEqual({ userId: "u1", outcome: "failed", note: "no_saved_card" });
    expect(p.calls).toEqual(["markPastDue"]);
    expect(p.markPastDue).toHaveBeenCalledWith("u1", row.next_charge_at);
  });

  it("an unknown plan price charges nothing", async () => {
    const p = makePorts();
    const r = await renewOne(row, undefined, NEXT, p);
    expect(r).toEqual({ userId: "u1", outcome: "failed", note: "unknown_plan:pro" });
    expect(p.calls).toEqual([]);
  });
});
