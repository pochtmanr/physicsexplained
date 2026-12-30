import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/fluctuations-and-dissipation/fluctuations-and-dissipation-hard-a-noise-thermometer";

describe("fluctuations-and-dissipation-hard-a-noise-thermometer", () => {
  it("computes V2", () => {
    expect(solve().V2).toBeCloseTo(1.6225, 2);
  });
  it("computes T", () => {
    expect(solve().T).toBeCloseTo(293.72, 1);
  });
  it("computes P", () => {
    expect(solve().P).toBeCloseTo(4.0563, 2);
  });
});
