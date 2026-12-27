import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/heat-engines-and-carnot/heat-engines-and-carnot-easy-an-engine-and-its-limit";

describe("heat-engines-and-carnot-easy-an-engine-and-its-limit", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.W).toBeCloseTo(840, 2);
    expect(s.eta).toBeCloseTo(35, 2);
    expect(s.eta_max).toBeCloseTo(40, 2);
  });
});
