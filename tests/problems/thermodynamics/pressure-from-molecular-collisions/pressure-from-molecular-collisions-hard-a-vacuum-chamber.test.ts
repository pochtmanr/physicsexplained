import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/pressure-from-molecular-collisions/pressure-from-molecular-collisions-hard-a-vacuum-chamber";

describe("pressure-from-molecular-collisions-hard-a-vacuum-chamber", () => {
  it("computes n", () => {
    expect(solve().n / 1e18).toBeCloseTo(2.41432, 4);
  });
  it("computes lam", () => {
    expect(solve().lam).toBeCloseTo(0.680983, 5);
  });
  it("computes Pm", () => {
    expect(solve().Pm).toBeCloseTo(0.0136197, 6);
  });
});
