import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-approach-to-absolute-zero/the-approach-to-absolute-zero-medium-nitrogen-through-a-valve";

describe("the-approach-to-absolute-zero-medium-nitrogen-through-a-valve", () => {
  it("computes bracket", () => {
    expect(solve().bracket).toBeCloseTo(7.1154, 3);
  });
  it("computes mu", () => {
    expect(solve().mu).toBeCloseTo(0.24452, 4);
  });
  it("computes dT", () => {
    expect(solve().dT).toBeCloseTo(4.8903, 3);
  });
});
