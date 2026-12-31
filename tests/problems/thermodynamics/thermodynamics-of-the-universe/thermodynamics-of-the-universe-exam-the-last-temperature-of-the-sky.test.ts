import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/thermodynamics-of-the-universe/thermodynamics-of-the-universe-exam-the-last-temperature-of-the-sky";

describe("thermodynamics-of-the-universe-exam-the-last-temperature-of-the-sky", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.floor / 2.2).toBeCloseTo(1, 2);
    expect(s.growth / 1.2387e+30).toBeCloseTo(1, 2);
    expect(s.time / 1214).toBeCloseTo(1, 2);
  });
});
