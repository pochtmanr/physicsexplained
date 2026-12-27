import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-engines-and-carnot/heat-engines-and-carnot-hard-a-carnot-cycle-of-air";

describe("heat-engines-and-carnot-hard-a-carnot-cycle-of-air", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.Qh).toBeCloseTo(1904.51, 2);
    expect(s.V3).toBeCloseTo(17.9303, 2);
    expect(s.V4).toBeCloseTo(7.1721, 2);
    expect(s.Qc).toBeCloseTo(1142.71, 2);
    expect(s.W_net).toBeCloseTo(761.80, 2);
  });
});
