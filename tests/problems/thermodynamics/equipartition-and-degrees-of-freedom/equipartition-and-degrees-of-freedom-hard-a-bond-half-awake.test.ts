import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/equipartition-and-degrees-of-freedom/equipartition-and-degrees-of-freedom-hard-a-bond-half-awake";

describe("equipartition-and-degrees-of-freedom-hard-a-bond-half-awake", () => {
  it("gives a share of 0.422, 24.3 J/(mol K) and 1.342", () => {
    const s = solve();
    expect(s.x).toBeCloseTo(3.353, 6);
    // 11.2426 × 28.588 / 27.588² = 0.4223
    expect(s.share).toBeCloseTo(0.4223, 3);
    expect(s.C_V).toBeCloseTo(24.296, 2);
    expect(s.gamma).toBeCloseTo(1.3422, 3);
  });
});
