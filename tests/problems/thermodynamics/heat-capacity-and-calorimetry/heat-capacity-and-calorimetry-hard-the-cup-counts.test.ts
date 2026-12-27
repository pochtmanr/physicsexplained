import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-capacity-and-calorimetry/heat-capacity-and-calorimetry-hard-the-cup-counts";

describe("heat-capacity-and-calorimetry-hard-the-cup-counts", () => {
  it("gives 672.75 J/K, 0.450 J/(g·K) and a 6.67 % error", () => {
    const s = solve();
    // 627.9 + 44.85; × 9.2 / (200 × 68.8)
    expect(s.C_cold).toBeCloseTo(672.75, 2);
    expect(s.c_s).toBeCloseTo(0.4498, 4);
    expect(s.error).toBeCloseTo(6.667, 3);
  });
});
