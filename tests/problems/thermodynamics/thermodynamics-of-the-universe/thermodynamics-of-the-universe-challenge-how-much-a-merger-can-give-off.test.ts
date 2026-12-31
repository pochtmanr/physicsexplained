import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/thermodynamics-of-the-universe/thermodynamics-of-the-universe-challenge-how-much-a-merger-can-give-off";

describe("thermodynamics-of-the-universe-challenge-how-much-a-merger-can-give-off", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.before / 2.625e+80).toBeCloseTo(1, 2);
    expect(s.least / 50).toBeCloseTo(1, 2);
    expect(s.fraction / 0.2857).toBeCloseTo(1, 2);
    expect(s.made / 2.0885e+80).toBeCloseTo(1, 2);
  });
});
