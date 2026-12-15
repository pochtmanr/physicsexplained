import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/electric-potential/electric-potential-hard-work-between-two-points";

describe("electric-potential-hard-work-between-two-points", () => {
  it("computes V_A", () => {
    expect(solve().V_A).toBeCloseTo(479.466666666667, 4);
  });

  it("computes V_B", () => {
    expect(solve().V_B).toBeCloseTo(179.8, 4);
  });

  it("computes W", () => {
    expect(solve().W).toBeCloseTo(0.899, 4);
  });
});
