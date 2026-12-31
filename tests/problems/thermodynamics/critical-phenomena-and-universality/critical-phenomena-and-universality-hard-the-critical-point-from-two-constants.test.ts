import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/critical-phenomena-and-universality/critical-phenomena-and-universality-hard-the-critical-point-from-two-constants";

describe("critical-phenomena-and-universality-hard-the-critical-point-from-two-constants", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.T_c).toBeCloseTo(303.8, 0);
    expect(s.P_c).toBeCloseTo(7.394, 2);
    expect(s.V_c).toBeCloseTo(128.1, 6);
    expect(s.ratio).toBeCloseTo(1.361, 2);
  });
});
