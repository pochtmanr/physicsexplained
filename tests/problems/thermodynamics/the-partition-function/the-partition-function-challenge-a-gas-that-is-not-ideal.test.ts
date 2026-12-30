import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-partition-function/the-partition-function-challenge-a-gas-that-is-not-ideal";

describe("the-partition-function-challenge-a-gas-that-is-not-ideal", () => {
  it("computes P", () => {
    expect(solve().P).toBeCloseTo(2441.15, 1);
  });
  it("computes E", () => {
    expect(solve().E).toBeCloseTo(3605.8, 1);
  });
});
