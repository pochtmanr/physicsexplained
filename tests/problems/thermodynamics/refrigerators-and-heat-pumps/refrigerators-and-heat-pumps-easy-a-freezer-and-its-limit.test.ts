import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/refrigerators-and-heat-pumps/refrigerators-and-heat-pumps-easy-a-freezer-and-its-limit";

describe("refrigerators-and-heat-pumps-easy-a-freezer-and-its-limit", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.Qh).toBeCloseTo(2100, 6);
    expect(s.cop_fridge).toBeCloseTo(2.5, 6);
    expect(s.cop_pump).toBeCloseTo(3.5, 6);
    expect(s.cop_max).toBeCloseTo(5.93, 2);
  });
});
