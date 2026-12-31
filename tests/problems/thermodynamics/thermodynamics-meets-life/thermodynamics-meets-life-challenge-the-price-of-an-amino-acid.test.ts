import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/thermodynamics-meets-life/thermodynamics-meets-life-challenge-the-price-of-an-amino-acid";

describe("thermodynamics-meets-life-challenge-the-price-of-an-amino-acid", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.least / 12.8218).toBeCloseTo(1, 3);
    expect(s.spent / 332.116).toBeCloseTo(1, 3);
    expect(s.ratio / 25.902).toBeCloseTo(1, 3);
    expect(s.protein / 99.635).toBeCloseTo(1, 3);
  });
});
