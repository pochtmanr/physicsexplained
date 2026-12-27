import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-second-law/the-second-law-medium-a-plant-on-warm-water";

describe("the-second-law-medium-a-plant-on-warm-water", () => {
  it("computes eta", () => {
    expect(solve().eta).toBeCloseTo(6.70803, 4);
  });
  it("computes Pmax", () => {
    expect(solve().Pmax).toBeCloseTo(570.183, 2);
  });
  it("computes net", () => {
    expect(solve().net).toBeCloseTo(1.21176, 4);
  });
});
