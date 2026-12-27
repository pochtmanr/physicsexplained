import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/isothermal-and-adiabatic-processes/isothermal-and-adiabatic-processes-easy-work-at-constant-temperature";

describe("isothermal-and-adiabatic-processes-easy-work-at-constant-temperature", () => {
  it("computes W", () => {
    expect(solve().W).toBeCloseTo(2285.41, 1);
  });
  it("computes P_2", () => {
    expect(solve().P_2).toBeCloseTo(99.768, 2);
  });
});
