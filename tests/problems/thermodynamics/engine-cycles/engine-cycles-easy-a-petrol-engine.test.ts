import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/engine-cycles/engine-cycles-easy-a-petrol-engine";

describe("engine-cycles-easy-a-petrol-engine", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.r).toBeCloseTo(9, 2);
    expect(s.eta).toBeCloseTo(58.4756, 2);
    expect(s.W).toBeCloseTo(467.805, 2);
  });
});
