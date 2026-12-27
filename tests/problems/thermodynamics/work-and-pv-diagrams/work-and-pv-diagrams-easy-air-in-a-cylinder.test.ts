import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/work-and-pv-diagrams/work-and-pv-diagrams-easy-air-in-a-cylinder";

describe("work-and-pv-diagrams-easy-air-in-a-cylinder", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.W).toBeCloseTo(151.99, 2);
    expect(s.dU).toBeCloseTo(380.01, 2);
  });
});
