import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/gauss-law/gauss-law-challenge-two-charged-sheets";

describe("gauss-law-challenge-two-charged-sheets", () => {
  it("computes E_between", () => {
    expect(solve().E_between).toBeCloseTo(282485.875706215, 4);
  });

  it("computes E_outside", () => {
    expect(solve().E_outside).toBeCloseTo(169491.525423729, 4);
  });

  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(1.66666666666667, 4);
  });
});
