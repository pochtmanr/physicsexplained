import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/equipartition-and-degrees-of-freedom/equipartition-and-degrees-of-freedom-challenge-why-only-hydrogen-stops-turning";

describe("equipartition-and-degrees-of-freedom-challenge-why-only-hydrogen-stops-turning", () => {
  it("gives 85.3 K for hydrogen and 2.86 K for nitrogen", () => {
    const s = solve();
    // 1.674 × 75.1² / 2 = 4720.7
    expect(s.I_H).toBeCloseTo(4.7207, 3);
    expect(s.theta_H).toBeCloseTo(85.3, 1);
    expect(s.theta_N).toBeCloseTo(2.864, 2);
  });
});
