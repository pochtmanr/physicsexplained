import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/pressure-from-molecular-collisions/pressure-from-molecular-collisions-exam-speeds-from-a-pressure-gauge";

describe("pressure-from-molecular-collisions-exam-speeds-from-a-pressure-gauge", () => {
  it("computes v_formula", () => {
    expect(solve().v_formula).toBeCloseTo(519.615, 2);
  });
  it("computes v", () => {
    expect(solve().v).toBeCloseTo(519.615, 2);
  });
  it("computes T", () => {
    expect(solve().T).toBeCloseTo(303.118, 2);
  });
  it("computes lam", () => {
    expect(solve().lam).toBeCloseTo(38.2256, 3);
  });
});
