import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/work-and-pv-diagrams/work-and-pv-diagrams-medium-two-paths";

describe("work-and-pv-diagrams-medium-two-paths", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.dU).toBeCloseTo(5250, 6);
    expect(s.W1).toBeCloseTo(3000, 6);
    expect(s.Q1).toBeCloseTo(8250, 6);
    expect(s.W2).toBeCloseTo(2000, 6);
    expect(s.Q2).toBeCloseTo(7250, 6);
  });
});
