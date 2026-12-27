import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/work-and-pv-diagrams/work-and-pv-diagrams-hard-a-rectangular-cycle";

describe("work-and-pv-diagrams-hard-a-rectangular-cycle", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.W_net).toBeCloseTo(800, 3);
    expect(s.Q_in).toBeCloseTo(5200, 3);
    expect(s.Q_out).toBeCloseTo(4400, 3);
    expect(s.fraction).toBeCloseTo(15.385, 3);
  });
});
