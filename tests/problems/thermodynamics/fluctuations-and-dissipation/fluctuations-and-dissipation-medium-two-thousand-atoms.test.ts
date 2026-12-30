import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/fluctuations-and-dissipation/fluctuations-and-dissipation-medium-two-thousand-atoms";

describe("fluctuations-and-dissipation-medium-two-thousand-atoms", () => {
  it("computes E", () => {
    expect(solve().E).toBeCloseTo(12.429, 2);
  });
  it("computes sigma", () => {
    expect(solve().sigma).toBeCloseTo(2.2692, 2);
  });
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(1.8257, 2);
  });
});
