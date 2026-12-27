import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-engines-and-carnot/heat-engines-and-carnot-exam-an-inventors-claim";

describe("heat-engines-and-carnot-exam-an-inventors-claim", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.eta).toBeCloseTo(50, 2);
    expect(s.eta_max).toBeCloseTo(37.5, 2);
    expect(s.Q_back).toBeCloseTo(2000, 2);
    expect(s.uphill).toBeCloseTo(500, 2);
    expect(s.W_max).toBeCloseTo(562.5, 2);
  });
});
