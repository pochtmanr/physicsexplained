import { describe, it, expect } from "vitest";
import { MICROS_PER_UNIT, chargeUnits } from "@/lib/ask/pricing";
import { PLANS } from "@/lib/billing/plans";

describe("chargeUnits", () => {
  it("charges one unit per two micro-dollars", () => {
    expect(MICROS_PER_UNIT).toBe(2);
    expect(chargeUnits(2)).toBe(1);
    expect(chargeUnits(1000)).toBe(500);
  });

  it("rounds up, so a cost is never charged as nothing", () => {
    expect(chargeUnits(1)).toBe(1);
    expect(chargeUnits(3)).toBe(2);
    expect(chargeUnits(0.4)).toBe(1);
  });

  it("charges nothing for zero, negative or non-finite cost", () => {
    expect(chargeUnits(0)).toBe(0);
    expect(chargeUnits(-5)).toBe(0);
    expect(chargeUnits(Number.NaN)).toBe(0);
    expect(chargeUnits(Number.POSITIVE_INFINITY)).toBe(0);
  });

  it("makes the stored allowances worth $1.50 and $4.60", () => {
    expect(chargeUnits(1_500_000)).toBe(750_000);
    expect(chargeUnits(1_500_000)).toBe(PLANS.starter.tokensAllowance);
    expect(chargeUnits(4_600_000)).toBe(PLANS.pro.tokensAllowance);
  });
});
