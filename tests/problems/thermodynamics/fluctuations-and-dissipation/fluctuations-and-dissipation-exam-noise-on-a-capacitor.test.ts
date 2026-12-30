import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/fluctuations-and-dissipation/fluctuations-and-dissipation-exam-noise-on-a-capacitor";

describe("fluctuations-and-dissipation-exam-noise-on-a-capacitor", () => {
  it("computes V", () => {
    expect(solve().V).toBeCloseTo(64.367, 2);
  });
  it("computes n", () => {
    expect(solve().n).toBeCloseTo(401.79, 1);
  });
  it("computes Df", () => {
    expect(solve().Df).toBeCloseTo(25, 2);
  });
});
