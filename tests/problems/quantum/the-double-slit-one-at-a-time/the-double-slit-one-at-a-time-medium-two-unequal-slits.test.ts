import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-double-slit-one-at-a-time/the-double-slit-one-at-a-time-medium-two-unequal-slits";

describe("the-double-slit-one-at-a-time-medium-two-unequal-slits", () => {
  it("computes R_max", () => {
    expect(solve().R_max).toBeCloseTo(225, 9);
  });
  it("computes R_min", () => {
    expect(solve().R_min).toBeCloseTo(25, 9);
  });
  it("computes V", () => {
    expect(solve().V).toBeCloseTo(0.8, 9);
  });
});
