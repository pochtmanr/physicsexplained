import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/pressure-from-molecular-collisions/pressure-from-molecular-collisions-easy-a-litre-of-nitrogen";

describe("pressure-from-molecular-collisions-easy-a-litre-of-nitrogen", () => {
  it("computes P", () => {
    expect(solve().P).toBeCloseTo(103.577, 2);
  });
  it("computes E", () => {
    expect(solve().E).toBeCloseTo(6.21447, 4);
  });
  it("computes T", () => {
    expect(solve().T).toBeCloseTo(300.075, 2);
  });
});
