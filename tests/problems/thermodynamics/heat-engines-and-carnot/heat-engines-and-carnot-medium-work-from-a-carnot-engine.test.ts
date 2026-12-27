import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-engines-and-carnot/heat-engines-and-carnot-medium-work-from-a-carnot-engine";

describe("heat-engines-and-carnot-medium-work-from-a-carnot-engine", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.eta).toBeCloseTo(33.3333, 2);
    expect(s.Qh).toBeCloseTo(3600, 2);
    expect(s.Qc).toBeCloseTo(2400, 2);
    expect(s.Tc_new).toBeCloseTo(270, 2);
    expect(s.Th_new).toBeCloseTo(500, 2);
  });
});
