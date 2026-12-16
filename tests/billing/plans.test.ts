import { describe, it, expect } from "vitest";
import { PLANS, SELLABLE_PLANS, getPlan, allowanceFor, isSellable } from "@/lib/billing/plans";

describe("plans", () => {
  it("defines free / starter / pro with correct price and allowance", () => {
    expect(PLANS.free.priceCents).toBe(0);
    expect(PLANS.free.tokensAllowance).toBe(0);
    expect(PLANS.free.freeQuestions).toBe(3);

    expect(PLANS.starter.priceCents).toBe(600);
    expect(PLANS.starter.tokensAllowance).toBe(750_000);

    expect(PLANS.pro.priceCents).toBe(2000);
    expect(PLANS.pro.tokensAllowance).toBe(2_300_000);
  });

  it("sells one paid plan, shown as Pro; the old pro id is kept but not sold", () => {
    expect(SELLABLE_PLANS).toEqual(["starter"]);
    expect(isSellable("starter")).toBe(true);
    expect(isSellable("pro")).toBe(false);
    expect(isSellable("free")).toBe(false);
    expect(PLANS.starter.label).toBe("Pro");
    expect(PLANS.pro.label).toBe("Pro (legacy)");
  });

  it("does not describe a plan in tokens or in a number of questions", () => {
    for (const id of ["starter", "pro"] as const) {
      expect(PLANS[id].blurb).not.toMatch(/token|question|\d/i);
    }
  });

  it("getPlan returns canonical plan by id", () => {
    expect(getPlan("pro").id).toBe("pro");
    expect(() => getPlan("enterprise" as never)).toThrow();
  });

  it("allowanceFor returns cost units for paid, 0 for free", () => {
    expect(allowanceFor("free")).toBe(0);
    expect(allowanceFor("starter")).toBe(750_000);
    expect(allowanceFor("pro")).toBe(2_300_000);
  });
});
