import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-clausius-clapeyron-relation/the-clausius-clapeyron-relation-medium-tea-in-the-andes";

describe("the-clausius-clapeyron-relation-medium-tea-in-the-andes", () => {
  it("computes ln", () => {
    expect(solve().ln).toBeCloseTo(0.4439, 3);
  });
  it("computes Tb", () => {
    expect(solve().Tb).toBeCloseTo(360.9214, 3);
  });
  it("computes celsius", () => {
    expect(solve().celsius).toBeCloseTo(87.7714, 3);
  });
});
