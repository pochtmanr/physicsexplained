import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/critical-phenomena-and-universality/critical-phenomena-and-universality-challenge-patches-as-long-as-light";

describe("critical-phenomena-and-universality-challenge-patches-as-long-as-light", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.xi).toBeCloseTo(5.504, 2);
    expect(s.dT).toBeCloseTo(2.337, 2);
    expect(s.growth).toBeCloseTo(93700, -3);
  });
});
