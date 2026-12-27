import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/engine-cycles/engine-cycles-medium-temperatures-round-the-loop";

describe("engine-cycles-medium-temperatures-round-the-loop", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.T2).toBeCloseTo(689.219, 2);
    expect(s.T4).toBeCloseTo(870.551, 2);
    expect(s.Q_h).toBeCloseTo(27.2642, 2);
    expect(s.Q_c).toBeCloseTo(11.8675, 2);
    expect(s.eta).toBeCloseTo(56.4725, 2);
  });
});
