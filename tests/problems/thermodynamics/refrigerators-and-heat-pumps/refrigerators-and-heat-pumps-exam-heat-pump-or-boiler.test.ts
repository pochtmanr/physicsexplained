import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/refrigerators-and-heat-pumps/refrigerators-and-heat-pumps-exam-heat-pump-or-boiler";

describe("refrigerators-and-heat-pumps-exam-heat-pump-or-boiler", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.cop).toBeCloseTo(2.8267, 3);
    expect(s.Q_boiler).toBeCloseTo(95, 6);
    expect(s.Q_pump).toBeCloseTo(113.07, 1);
    expect(s.eta_min).toBeCloseTo(33.608, 2);
    expect(s.T_even).toBeCloseTo(264.44, 1);
  });
});
