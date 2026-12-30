import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/bose-and-fermi-statistics/bose-and-fermi-statistics-hard-the-fermi-sea-of-sodium";

describe("bose-and-fermi-statistics-hard-the-fermi-sea-of-sodium", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.n).toBeCloseTo(2.5356, 4);
    expect(s.E_F).toBeCloseTo(3.148, 2);
    expect(s.T_F).toBeCloseTo(36515, -2);
  });
});
