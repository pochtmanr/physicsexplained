import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/capacitance-and-field-energy/capacitance-and-field-energy-exam-pulling-the-plates-apart";

describe("capacitance-and-field-energy-exam-pulling-the-plates-apart", () => {
  it("computes C_1", () => {
    expect(solve().C_1).toBeCloseTo(221.25, 4);
  });

  it("computes Q", () => {
    expect(solve().Q).toBeCloseTo(110.625, 4);
  });

  it("computes V_2", () => {
    expect(solve().V_2).toBeCloseTo(1000.0, 4);
  });

  it("computes W", () => {
    expect(solve().W).toBeCloseTo(27.65625, 4);
  });
});
