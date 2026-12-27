import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/isothermal-and-adiabatic-processes/isothermal-and-adiabatic-processes-exam-cloud-base-and-the-foehn";

describe("isothermal-and-adiabatic-processes-exam-cloud-base-and-the-foehn", () => {
  it("computes h", () => {
    expect(solve().h).toBeCloseTo(1.5, 6);
  });
  it("computes T_base", () => {
    expect(solve().T_base).toBeCloseTo(13.3, 4);
  });
  it("computes T_top", () => {
    expect(solve().T_top).toBeCloseTo(4.3, 4);
  });
  it("computes T_down", () => {
    expect(solve().T_down).toBeCloseTo(33.7, 4);
  });
});
