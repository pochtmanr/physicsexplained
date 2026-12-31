import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-third-law/the-third-law-exam-molecules-either-way-round";

describe("the-third-law-exam-molecules-either-way-round", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.random).toBeCloseTo(5.763, 2);
    expect(s.ways).toBeCloseTo(1.739, 2);
    expect(s.powers).toBeCloseTo(24.03, 1);
  });
});
