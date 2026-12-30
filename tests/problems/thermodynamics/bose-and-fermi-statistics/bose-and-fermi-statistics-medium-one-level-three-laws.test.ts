import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/bose-and-fermi-statistics/bose-and-fermi-statistics-medium-one-level-three-laws";

describe("bose-and-fermi-statistics-medium-one-level-three-laws", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.x).toBeCloseTo(1.9342, 4);
    expect(s.fd).toBeCloseTo(0.12629, 5);
    expect(s.be).toBeCloseTo(0.16897, 5);
    expect(s.ratio).toBeCloseTo(1.3379, 4);
  });
});
