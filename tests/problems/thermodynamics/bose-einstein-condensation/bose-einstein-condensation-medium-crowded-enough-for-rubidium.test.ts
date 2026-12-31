import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/bose-einstein-condensation/bose-einstein-condensation-medium-crowded-enough-for-rubidium";

describe("bose-einstein-condensation-medium-crowded-enough-for-rubidium", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.lambda).toBeCloseTo(454.2, 0);
    expect(s.density).toBeCloseTo(2.788, 2);
    expect(s.thin).toBeCloseTo(8.786, 1);
  });
});
