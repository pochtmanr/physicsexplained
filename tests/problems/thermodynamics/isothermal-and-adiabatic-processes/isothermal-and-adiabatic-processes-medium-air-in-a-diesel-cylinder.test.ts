import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/isothermal-and-adiabatic-processes/isothermal-and-adiabatic-processes-medium-air-in-a-diesel-cylinder";

describe("isothermal-and-adiabatic-processes-medium-air-in-a-diesel-cylinder", () => {
  it("computes T_2", () => {
    expect(solve().T_2).toBeCloseTo(909.43, 1);
  });
  it("computes P_2", () => {
    expect(solve().P_2).toBeCloseTo(4898.8, 0);
  });
});
