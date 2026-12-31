import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/critical-phenomena-and-universality/critical-phenomena-and-universality-exam-two-wells";

describe("critical-phenomena-and-universality-exam-two-wells", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.m).toBeCloseTo(0.28284, 4);
    expect(s.hump).toBeCloseTo(3.2, 8);
    expect(s.real).toBeCloseTo(1.5713, 3);
  });
});
