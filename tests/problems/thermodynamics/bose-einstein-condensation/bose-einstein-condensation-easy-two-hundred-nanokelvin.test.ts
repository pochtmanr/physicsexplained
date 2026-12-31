import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/bose-einstein-condensation/bose-einstein-condensation-easy-two-hundred-nanokelvin";

describe("bose-einstein-condensation-easy-two-hundred-nanokelvin", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.ratio).toBeCloseTo(0.692, 4);
    expect(s.share).toBeCloseTo(0.6686, 4);
    expect(s.number).toBeCloseTo(26743, 0);
  });
});
