import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/work-and-pv-diagrams/work-and-pv-diagrams-exam-an-indicator-diagram";

describe("work-and-pv-diagrams-exam-an-indicator-diagram", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.W_in).toBeCloseTo(16500, 2);
    expect(s.W_exp).toBeCloseTo(22873.86, 2);
    expect(s.W_net).toBeCloseTo(30373.86, 2);
    expect(s.P_mean).toBeCloseTo(50.623, 2);
    expect(s.power).toBeCloseTo(20.2492, 2);
  });
});
