import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/thermodynamics-of-the-universe/thermodynamics-of-the-universe-hard-a-cloud-that-warms-by-losing-heat";

describe("thermodynamics-of-the-universe-hard-a-cloud-that-warms-by-losing-heat", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.heat / 4.142e+39).toBeCloseTo(1, 2);
    expect(s.cloud / -2.871e+34).toBeCloseTo(1, 2);
    expect(s.total / 1.352e+36).toBeCloseTo(1, 2);
  });
});
