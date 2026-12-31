import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-ising-model/the-ising-model-medium-one-flip-by-hand";

describe("the-ising-model-medium-one-flip-by-hand", () => {
  it("computes dE", () => {
    expect(solve().dE / 4).toBeCloseTo(1, 3);
  });
  it("computes P", () => {
    expect(solve().P / 0.119203).toBeCloseTo(1, 3);
  });
  it("computes back", () => {
    expect(solve().back / 7.389056).toBeCloseTo(1, 3);
  });
});
