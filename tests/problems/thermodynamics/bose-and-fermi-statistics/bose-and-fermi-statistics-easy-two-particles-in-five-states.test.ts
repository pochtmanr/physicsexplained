import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/bose-and-fermi-statistics/bose-and-fermi-statistics-easy-two-particles-in-five-states";

describe("bose-and-fermi-statistics-easy-two-particles-in-five-states", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.bosons).toBeCloseTo(15, 6);
    expect(s.fermions).toBeCloseTo(10, 6);
    expect(s.share).toBeCloseTo(0.3333333333333333, 6);
  });
});
