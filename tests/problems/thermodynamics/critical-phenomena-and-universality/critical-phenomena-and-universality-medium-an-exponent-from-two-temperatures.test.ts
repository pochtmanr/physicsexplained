import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/critical-phenomena-and-universality/critical-phenomena-and-universality-medium-an-exponent-from-two-temperatures";

describe("critical-phenomena-and-universality-medium-an-exponent-from-two-temperatures", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.gaps).toBeCloseTo(2.2693, 3);
    expect(s.distances).toBeCloseTo(10.026, 2);
    expect(s.beta).toBeCloseTo(0.3555, 3);
  });
});
