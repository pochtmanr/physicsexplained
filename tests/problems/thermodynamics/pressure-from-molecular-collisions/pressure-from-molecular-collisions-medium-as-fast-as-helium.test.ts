import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/pressure-from-molecular-collisions/pressure-from-molecular-collisions-medium-as-fast-as-helium";

describe("pressure-from-molecular-collisions-medium-as-fast-as-helium", () => {
  it("computes v", () => {
    expect(solve().v).toBeCloseTo(1367.33, 1);
  });
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(2.64552, 4);
  });
  it("computes TN", () => {
    expect(solve().TN).toBeCloseTo(2099.64, 1);
  });
});
