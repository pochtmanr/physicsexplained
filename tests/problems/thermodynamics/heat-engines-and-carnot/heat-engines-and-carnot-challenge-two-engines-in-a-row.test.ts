import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-engines-and-carnot/heat-engines-and-carnot-challenge-two-engines-in-a-row";

describe("heat-engines-and-carnot-challenge-two-engines-in-a-row", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.W_total).toBeCloseTo(1250, 2);
    expect(s.T_work).toBeCloseTo(550, 2);
    expect(s.T_eff).toBeCloseTo(489.898, 2);
    expect(s.eta_each).toBeCloseTo(38.7628, 2);
  });
});
