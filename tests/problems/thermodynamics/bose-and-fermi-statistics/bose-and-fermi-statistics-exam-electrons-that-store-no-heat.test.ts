import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/bose-and-fermi-statistics/bose-and-fermi-statistics-exam-electrons-that-store-no-heat";

describe("bose-and-fermi-statistics-exam-electrons-that-store-no-heat", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.T_F).toBeCloseTo(81235, -1);
    expect(s.C_el).toBeCloseTo(0.15152, 4);
    expect(s.suppression).toBeCloseTo(82.31, 1);
    expect(s.share).toBeCloseTo(0.6075, 3);
  });
});
