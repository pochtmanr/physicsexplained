import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/critical-phenomena-and-universality/critical-phenomena-and-universality-easy-xenon-five-degrees-below";

describe("critical-phenomena-and-universality-easy-xenon-five-degrees-below", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.distance).toBeCloseTo(0.02002, 4);
    expect(s.gap).toBeCloseTo(1024, 6);
    expect(s.reduced).toBeCloseTo(0.92838, 4);
  });
});
