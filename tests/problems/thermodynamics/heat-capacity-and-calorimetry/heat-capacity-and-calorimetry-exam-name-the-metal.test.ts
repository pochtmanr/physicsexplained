import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-capacity-and-calorimetry/heat-capacity-and-calorimetry-exam-name-the-metal";

describe("heat-capacity-and-calorimetry-exam-name-the-metal", () => {
  it("gives 2135 J, 0.232 J/(g·K) and 107 g/mol", () => {
    const s = solve();
    // 627.9 × 3.4; / (120 × 76.6); 24.942 / 0.23225
    expect(s.Q).toBeCloseTo(2134.86, 2);
    expect(s.c_s).toBeCloseTo(0.23225, 5);
    expect(s.M).toBeCloseTo(107.39, 2);
  });
});
