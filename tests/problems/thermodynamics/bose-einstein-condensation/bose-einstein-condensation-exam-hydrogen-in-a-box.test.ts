import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/bose-einstein-condensation/bose-einstein-condensation-exam-hydrogen-in-a-box";

describe("bose-einstein-condensation-exam-hydrogen-in-a-box", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.critical).toBeCloseTo(50.8, 0);
    expect(s.half).toBeCloseTo(0.6464, 4);
    expect(s.ninety).toBeCloseTo(10.95, 1);
  });
});
