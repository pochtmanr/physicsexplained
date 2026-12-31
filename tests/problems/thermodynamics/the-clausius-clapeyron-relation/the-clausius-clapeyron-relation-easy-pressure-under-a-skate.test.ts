import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-clausius-clapeyron-relation/the-clausius-clapeyron-relation-easy-pressure-under-a-skate";

describe("the-clausius-clapeyron-relation-easy-pressure-under-a-skate", () => {
  it("computes p", () => {
    expect(solve().p).toBeCloseTo(3.4335, 3);
  });
  it("computes shift", () => {
    expect(solve().shift).toBeCloseTo(0.2543, 3);
  });
});
