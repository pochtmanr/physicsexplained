import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/engine-cycles/engine-cycles-hard-diesel-against-otto";

describe("engine-cycles-hard-diesel-against-otto", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.T2).toBeCloseTo(1027.481, 2);
    expect(s.rho).toBeCloseTo(1.99906, 2);
    expect(s.T4).toBeCloseTo(817.559, 2);
    expect(s.eta).toBeCloseTo(64.6824, 2);
    expect(s.eta_petrol).toBeCloseTo(60.1893, 2);
  });
});
