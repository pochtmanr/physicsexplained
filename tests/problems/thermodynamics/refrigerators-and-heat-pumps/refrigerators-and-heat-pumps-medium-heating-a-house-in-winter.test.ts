import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/refrigerators-and-heat-pumps/refrigerators-and-heat-pumps-medium-heating-a-house-in-winter";

describe("refrigerators-and-heat-pumps-medium-heating-a-house-in-winter", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.limit).toBeCloseTo(8.8, 6);
    expect(s.cop).toBeCloseTo(3.52, 6);
    expect(s.P).toBeCloseTo(2.2727, 3);
    expect(s.Q_out).toBeCloseTo(5.7273, 3);
  });
});
