import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/isothermal-and-adiabatic-processes/isothermal-and-adiabatic-processes-hard-expansion-with-the-heat-shut-out";

describe("isothermal-and-adiabatic-processes-hard-expansion-with-the-heat-shut-out", () => {
  it("computes T_2", () => {
    expect(solve().T_2).toBeCloseTo(207.943, 2);
  });
  it("computes W_ad", () => {
    expect(solve().W_ad).toBeCloseTo(1913.4, 1);
  });
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(0.83722, 4);
  });
});
