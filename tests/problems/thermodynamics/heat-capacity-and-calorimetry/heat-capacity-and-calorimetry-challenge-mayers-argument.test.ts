import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-capacity-and-calorimetry/heat-capacity-and-calorimetry-challenge-mayers-argument";

describe("heat-capacity-and-calorimetry-challenge-mayers-argument", () => {
  it("gives 4.19 J per calorie", () => {
    const s = solve();
    // 0.24 × (1 − 1/1.4) = 0.068571; 8.314 / 28.96 = 0.28709
    expect(s.dc).toBeCloseTo(0.068571, 6);
    expect(s.w).toBeCloseTo(0.28709, 5);
    expect(s.J).toBeCloseTo(4.1867, 3);
  });
});
