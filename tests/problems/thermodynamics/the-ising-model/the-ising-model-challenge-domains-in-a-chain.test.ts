import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-ising-model/the-ising-model-challenge-domains-in-a-chain";

describe("the-ising-model-challenge-domains-in-a-chain", () => {
  it("computes p_formula", () => {
    expect(solve().p_formula / 0.009547).toBeCloseTo(1, 3);
  });
  it("computes L", () => {
    expect(solve().L / 104.750271).toBeCloseTo(1, 3);
  });
  it("computes xi", () => {
    expect(solve().xi / 51.873529).toBeCloseTo(1, 3);
  });
  it("computes g", () => {
    expect(solve().g / 0.145473).toBeCloseTo(1, 3);
  });
});
