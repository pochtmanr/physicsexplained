import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-clausius-clapeyron-relation/the-clausius-clapeyron-relation-challenge-under-the-antarctic-ice";

describe("the-clausius-clapeyron-relation-challenge-under-the-antarctic-ice", () => {
  it("computes p", () => {
    expect(solve().p).toBeCloseTo(33.7341, 3);
  });
  it("computes slope", () => {
    expect(solve().slope).toBeCloseTo(-13.5094, 3);
  });
  it("computes shift", () => {
    expect(solve().shift).toBeCloseTo(-2.4971, 3);
  });
});
