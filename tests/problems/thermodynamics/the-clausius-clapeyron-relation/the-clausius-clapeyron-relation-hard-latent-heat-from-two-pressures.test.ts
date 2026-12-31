import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-clausius-clapeyron-relation/the-clausius-clapeyron-relation-hard-latent-heat-from-two-pressures";

describe("the-clausius-clapeyron-relation-hard-latent-heat-from-two-pressures", () => {
  it("computes L", () => {
    expect(solve().L).toBeCloseTo(41657.6, 0);
  });
  it("computes perKg", () => {
    expect(solve().perKg).toBeCloseTo(2312.4, 0);
  });
  it("computes dS", () => {
    expect(solve().dS).toBeCloseTo(111.6376, 3);
  });
});
