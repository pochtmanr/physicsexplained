import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/thermodynamics-meets-life/thermodynamics-meets-life-hard-what-atp-can-pay-for";

describe("thermodynamics-meets-life-hard-what-atp-can-pay-for", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.quotient / 0.0008).toBeCloseTo(1, 3);
    expect(s.gibbs / -48.879).toBeCloseTo(1, 3);
    expect(s.ratio / 172310000.0).toBeCloseTo(1, 3);
  });
});
