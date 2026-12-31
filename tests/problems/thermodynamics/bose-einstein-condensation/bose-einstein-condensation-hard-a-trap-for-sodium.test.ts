import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/bose-einstein-condensation/bose-einstein-condensation-hard-a-trap-for-sodium";

describe("bose-einstein-condensation-hard-a-trap-for-sodium", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.mean).toBeCloseTo(141.4, 0);
    expect(s.critical).toBeCloseTo(296.3, 0);
    expect(s.atoms).toBeCloseTo(4.807, 1);
  });
});
