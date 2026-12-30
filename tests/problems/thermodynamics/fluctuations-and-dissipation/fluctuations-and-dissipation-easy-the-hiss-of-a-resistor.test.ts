import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/fluctuations-and-dissipation/fluctuations-and-dissipation-easy-the-hiss-of-a-resistor";

describe("fluctuations-and-dissipation-easy-the-hiss-of-a-resistor", () => {
  it("computes V2", () => {
    expect(solve().V2).toBeCloseTo(15.318, 2);
  });
  it("computes V", () => {
    expect(solve().V).toBeCloseTo(3.9138, 2);
  });
});
