import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/isothermal-and-adiabatic-processes/isothermal-and-adiabatic-processes-challenge-why-joule-saw-nothing";

describe("isothermal-and-adiabatic-processes-challenge-why-joule-saw-nothing", () => {
  it("computes dT_gas", () => {
    expect(solve().dT_gas).toBeCloseTo(3.0305, 3);
  });
  it("computes C_gas", () => {
    expect(solve().C_gas).toBeCloseTo(43.264, 3);
  });
  it("computes dT_water", () => {
    expect(solve().dT_water).toBeCloseTo(0.0041703, 6);
  });
});
