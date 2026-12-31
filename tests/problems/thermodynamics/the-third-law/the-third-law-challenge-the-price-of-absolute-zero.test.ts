import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-third-law/the-third-law-challenge-the-price-of-absolute-zero";

describe("the-third-law-challenge-the-price-of-absolute-zero", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.heat).toBeCloseTo(9.8878, 3);
    expect(s.work).toBeCloseTo(4.8808, 3);
    expect(s.block).toBeCloseTo(76.80, 1);
    expect(s.ice).toBeCloseTo(0.2300, 3);
  });
});
