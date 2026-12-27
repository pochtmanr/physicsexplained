import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/equipartition-and-degrees-of-freedom/equipartition-and-degrees-of-freedom-easy-warming-a-bottle-of-nitrogen";

describe("equipartition-and-degrees-of-freedom-easy-warming-a-bottle-of-nitrogen", () => {
  it("gives 20.8 J/(mol K) and 1247 J", () => {
    const s = solve();
    // 2.5 × 8.314 = 20.785; × 2 × 30
    expect(s.C_V).toBeCloseTo(20.785, 3);
    expect(s.Q).toBeCloseTo(1247.1, 1);
  });
});
