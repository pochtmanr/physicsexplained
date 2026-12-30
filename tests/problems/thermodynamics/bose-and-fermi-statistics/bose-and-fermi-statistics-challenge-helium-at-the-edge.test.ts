import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/bose-and-fermi-statistics/bose-and-fermi-statistics-challenge-helium-at-the-edge";

describe("bose-and-fermi-statistics-challenge-helium-at-the-edge", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.n).toBeCloseTo(1.8808, 4);
    expect(s.lambda).toBeCloseTo(0.4247, 3);
    expect(s.D).toBeCloseTo(1.441, 2);
    expect(s.T_c).toBeCloseTo(2.839, 2);
  });
});
