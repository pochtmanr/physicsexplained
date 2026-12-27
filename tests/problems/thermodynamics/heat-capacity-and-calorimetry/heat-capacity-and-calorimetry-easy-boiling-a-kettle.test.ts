import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-capacity-and-calorimetry/heat-capacity-and-calorimetry-easy-boiling-a-kettle";

describe("heat-capacity-and-calorimetry-easy-boiling-a-kettle", () => {
  it("gives 502 kJ and 251 s", () => {
    const s = solve();
    // 1.5 × 4186 × 80 = 502 320 J; / 2000 W
    expect(s.Q).toBeCloseTo(502.32, 2);
    expect(s.t).toBeCloseTo(251.16, 2);
  });
});
