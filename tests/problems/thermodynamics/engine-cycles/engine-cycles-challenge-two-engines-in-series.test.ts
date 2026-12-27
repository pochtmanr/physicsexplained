import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/engine-cycles/engine-cycles-challenge-two-engines-in-series";

describe("engine-cycles-challenge-two-engines-in-series", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.eta).toBeCloseTo(57.85, 2);
    expect(s.fuel).toBeCloseTo(1037.165, 2);
    expect(s.waste).toBeCloseTo(437.165, 2);
  });
});
