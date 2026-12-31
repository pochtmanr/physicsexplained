import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/thermodynamics-meets-life/thermodynamics-meets-life-medium-a-planet-in-balance";

describe("thermodynamics-meets-life-medium-a-planet-in-balance", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.absorbed / 110.625).toBeCloseTo(1, 3);
    expect(s.temperature / 210.17).toBeCloseTo(1, 3);
    expect(s.ratio / 27.463).toBeCloseTo(1, 3);
  });
});
