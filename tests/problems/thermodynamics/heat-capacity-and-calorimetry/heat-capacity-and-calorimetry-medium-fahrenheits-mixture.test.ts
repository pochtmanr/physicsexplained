import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-capacity-and-calorimetry/heat-capacity-and-calorimetry-medium-fahrenheits-mixture";

describe("heat-capacity-and-calorimetry-medium-fahrenheits-mixture", () => {
  it("gives a ratio of 0.453 and 115.6 °F", () => {
    const s = solve();
    // 13.55 × 0.14 / 4.186 = 0.45318; (100 + 0.45318 × 150) / 1.45318
    expect(s.ratio).toBeCloseTo(0.45318, 4);
    expect(s.T).toBeCloseTo(115.59, 2);
  });
});
