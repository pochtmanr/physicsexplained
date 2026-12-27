import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-arrow-of-time/the-arrow-of-time-challenge-a-number-too-long-to-print";

describe("the-arrow-of-time-challenge-a-number-too-long-to-print", () => {
  it("computes dS", () => {
    expect(solve().dS).toBeCloseTo(5.76315, 4);
  });
  it("computes digits", () => {
    expect(solve().digits / 1e23).toBeCloseTo(1.81285, 4);
  });
  it("computes height", () => {
    expect(solve().height).toBeCloseTo(0.383225, 5);
  });
});
