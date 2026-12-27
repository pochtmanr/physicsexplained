import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/pressure-from-molecular-collisions/pressure-from-molecular-collisions-challenge-size-from-viscosity";

describe("pressure-from-molecular-collisions-challenge-size-from-viscosity", () => {
  it("computes lam", () => {
    expect(solve().lam).toBeCloseTo(99.1346, 3);
  });
  it("computes d_formula", () => {
    expect(solve().d_formula * 1e9).toBeCloseTo(0.304672, 5);
  });
  it("computes d", () => {
    expect(solve().d).toBeCloseTo(0.304672, 5);
  });
});
