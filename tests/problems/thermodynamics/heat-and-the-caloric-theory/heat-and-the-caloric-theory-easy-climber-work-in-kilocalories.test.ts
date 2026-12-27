import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-and-the-caloric-theory/heat-and-the-caloric-theory-easy-climber-work-in-kilocalories";

describe("heat-and-the-caloric-theory-easy-climber-work-in-kilocalories", () => {
  it("computes W", () => {
    expect(solve().W).toBeCloseTo(68.67, 2);
  });
  it("computes kcal", () => {
    expect(solve().kcal).toBeCloseTo(16.4047, 3);
  });
});
