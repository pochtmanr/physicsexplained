import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/refrigerators-and-heat-pumps/refrigerators-and-heat-pumps-challenge-a-refrigerator-in-a-hot-kitchen";

describe("refrigerators-and-heat-pumps-challenge-a-refrigerator-in-a-hot-kitchen", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.Q1).toBeCloseTo(22.5, 6);
    expect(s.P1).toBeCloseTo(4.0468, 3);
    expect(s.P2).toBeCloseTo(16.187, 2);
    expect(s.ratio).toBeCloseTo(4, 6);
  });
});
