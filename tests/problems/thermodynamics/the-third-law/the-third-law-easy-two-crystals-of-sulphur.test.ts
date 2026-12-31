import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-third-law/the-third-law-easy-two-crystals-of-sulphur";

describe("the-third-law-easy-two-crystals-of-sulphur", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.gap).toBeCloseTo(1.088, 6);
    expect(s.heat).toBeCloseTo(801.4, 0);
  });
});
