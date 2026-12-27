import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/equipartition-and-degrees-of-freedom/equipartition-and-degrees-of-freedom-medium-the-unlabelled-cylinder";

describe("equipartition-and-degrees-of-freedom-medium-the-unlabelled-cylinder", () => {
  it("gives 1.667 and 3", () => {
    const s = solve();
    // 0.03995 × 104070.8 / 2494.2 = 1.6669
    expect(s.gamma).toBeCloseTo(1.6669, 3);
    expect(s.f).toBeCloseTo(3.0, 2);
  });
});
