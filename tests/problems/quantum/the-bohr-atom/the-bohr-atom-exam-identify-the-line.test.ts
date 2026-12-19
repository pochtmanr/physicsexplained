import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-bohr-atom/the-bohr-atom-exam-identify-the-line";

describe("the-bohr-atom-exam-identify-the-line", () => {
  it("identifies n = 4 → 2 (Hβ), r = 0.846 nm, v = 5.48 × 10⁵ m/s", () => {
    const s = solve();
    expect(s.n_u).toBeCloseTo(4, 2);
    expect(s.r).toBeCloseTo(0.8464, 4);
    expect(s.v).toBeCloseTo(547500, 0);
  });
});
