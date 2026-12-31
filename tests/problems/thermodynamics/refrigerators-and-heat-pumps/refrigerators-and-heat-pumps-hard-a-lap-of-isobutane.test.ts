import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/refrigerators-and-heat-pumps/refrigerators-and-heat-pumps-hard-a-lap-of-isobutane";

describe("refrigerators-and-heat-pumps-hard-a-lap-of-isobutane", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.q).toBeCloseTo(224.7, 6);
    expect(s.w).toBeCloseTo(116.7, 6);
    expect(s.cop).toBeCloseTo(1.9254, 3);
    expect(s.m).toBeCloseTo(0.53405, 4);
    expect(s.P).toBeCloseTo(62.323, 2);
    expect(s.x).toBeCloseTo(40.335, 2);
  });
});
