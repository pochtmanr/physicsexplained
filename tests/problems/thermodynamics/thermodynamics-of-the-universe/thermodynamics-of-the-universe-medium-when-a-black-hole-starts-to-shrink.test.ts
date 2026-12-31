import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/thermodynamics-of-the-universe/thermodynamics-of-the-universe-medium-when-a-black-hole-starts-to-shrink";

describe("thermodynamics-of-the-universe-medium-when-a-black-hole-starts-to-shrink", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.temperature / 61.7).toBeCloseTo(1, 2);
    expect(s.growth / 44180000.0).toBeCloseTo(1, 2);
    expect(s.today / 4.502e+22).toBeCloseTo(1, 2);
  });
});
