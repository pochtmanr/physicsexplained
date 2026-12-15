import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/capacitance-and-field-energy/capacitance-and-field-energy-challenge-energy-in-the-gap";

describe("capacitance-and-field-energy-challenge-energy-in-the-gap", () => {
  it("computes E", () => {
    expect(solve().E).toBeCloseTo(200000.0, 4);
  });

  it("computes u", () => {
    expect(solve().u).toBeCloseTo(0.177, 4);
  });

  it("computes U", () => {
    expect(solve().U * 1e+06).toBeCloseTo(17.7, 4);
  });
});
