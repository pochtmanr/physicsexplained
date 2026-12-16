import { describe, it, expect } from "vitest";
import { checkQuota, RENEWAL_GRACE_MS, type BillingRow } from "@/lib/billing/quota";

const base: BillingRow = {
  plan: "free", status: "active",
  tokens_allowance: 0, tokens_used: 0,
  free_questions_used: 0,
  cycle_end: new Date(Date.now() + 86_400_000).toISOString(),
};

describe("checkQuota", () => {
  it("allows free plan when under 3 questions", () => {
    expect(checkQuota({ ...base, free_questions_used: 2 })).toEqual({ ok: true });
  });
  it("blocks free plan at 3rd question", () => {
    expect(checkQuota({ ...base, free_questions_used: 3 })).toEqual({
      ok: false, reason: "free_quota_exhausted",
    });
  });
  it("allows exhausted free plan again once cycle_end has passed (monthly reset)", () => {
    expect(checkQuota({
      ...base, free_questions_used: 3,
      cycle_end: new Date(Date.now() - 60_000).toISOString(),
    })).toEqual({ ok: true });
  });
  it("allows starter plan with tokens remaining", () => {
    expect(checkQuota({ ...base, plan: "starter", tokens_allowance: 1_500_000, tokens_used: 1_000_000 }))
      .toEqual({ ok: true });
  });
  it("blocks starter at exactly allowance", () => {
    expect(checkQuota({ ...base, plan: "starter", tokens_allowance: 1_500_000, tokens_used: 1_500_000 }))
      .toEqual({ ok: false, reason: "tokens_exhausted" });
  });
  it("blocks any paid plan in past_due regardless of balance", () => {
    expect(checkQuota({ ...base, plan: "pro", status: "past_due", tokens_allowance: 4_000_000, tokens_used: 0 }))
      .toEqual({ ok: false, reason: "past_due" });
  });
  it("allows canceled plan until cycle_end", () => {
    expect(checkQuota({ ...base, plan: "pro", status: "canceled",
      tokens_allowance: 4_000_000, tokens_used: 100, cycle_end: new Date(Date.now() + 1000).toISOString() }))
      .toEqual({ ok: true });
  });
  it("blocks a canceled plan once cycle_end has passed, even with tokens left", () => {
    expect(checkQuota({ ...base, plan: "pro", status: "canceled",
      tokens_allowance: 4_000_000, tokens_used: 100, cycle_end: new Date(Date.now() - 1000).toISOString() }))
      .toEqual({ ok: false, reason: "tokens_exhausted" });
  });
  it("ends the renewal bypass after the grace period: a lapsed active row is not unlimited", () => {
    const row = {
      ...base, plan: "pro" as const, status: "active" as const,
      tokens_allowance: 4_000_000, tokens_used: 9_999_999,
    };
    const now = new Date("2026-12-16T00:00:00.000Z");
    const lapsedBy = (ms: number) => new Date(now.getTime() - ms).toISOString();
    expect(checkQuota({ ...row, cycle_end: lapsedBy(RENEWAL_GRACE_MS - 1000) }, now)).toEqual({ ok: true });
    expect(checkQuota({ ...row, cycle_end: lapsedBy(RENEWAL_GRACE_MS + 1000) }, now))
      .toEqual({ ok: false, reason: "past_due" });
    // also with tokens left: the period was not paid for
    expect(checkQuota({ ...row, tokens_used: 0, cycle_end: lapsedBy(30 * 24 * 3600 * 1000) }, now))
      .toEqual({ ok: false, reason: "past_due" });
  });
  it("bypasses exhausted tokens for paid+active when cycle_end has passed (renewal in flight)", () => {
    // Renewal window: cron + webhook hasn't landed yet; user paid for next cycle.
    expect(checkQuota({
      ...base, plan: "starter", status: "active",
      tokens_allowance: 1_500_000, tokens_used: 1_500_000,
      cycle_end: new Date(Date.now() - 60_000).toISOString(),
    })).toEqual({ ok: true });
  });
  it("still blocks past_due even if cycle_end has passed", () => {
    expect(checkQuota({
      ...base, plan: "starter", status: "past_due",
      tokens_allowance: 1_500_000, tokens_used: 1_500_000,
      cycle_end: new Date(Date.now() - 60_000).toISOString(),
    })).toEqual({ ok: false, reason: "past_due" });
  });
});
