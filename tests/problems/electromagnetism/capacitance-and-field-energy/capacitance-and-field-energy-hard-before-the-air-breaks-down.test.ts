import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/capacitance-and-field-energy/capacitance-and-field-energy-hard-before-the-air-breaks-down";

describe("capacitance-and-field-energy-hard-before-the-air-breaks-down", () => {
  it("computes V_max", () => {
    expect(solve().V_max).toBeCloseTo(1500.0, 4);
  });

  it("computes C", () => {
    expect(solve().C).toBeCloseTo(1.77, 4);
  });

  it("computes U", () => {
    expect(solve().U).toBeCloseTo(1.99125, 4);
  });
});
