import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/work-and-pv-diagrams/work-and-pv-diagrams-challenge-expansion-in-steps";

describe("work-and-pv-diagrams-challenge-expansion-in-steps", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.W_1).toBeCloseTo(3616.59, 2);
    expect(s.W_2).toBeCloseTo(4822.12, 2);
    expect(s.W_rev).toBeCloseTo(6684.88, 2);
    expect(s.lost).toBeCloseTo(1862.76, 2);
  });
});
