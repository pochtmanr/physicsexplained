import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-ideal-gas-law/the-ideal-gas-law-easy-boyles-last-reading";

describe("the-ideal-gas-law-easy-boyles-last-reading", () => {
  it("computes P", () => {
    expect(solve().P).toBeCloseTo(117.5625, 6);
  });
  it("computes Pb", () => {
    expect(solve().Pb).toBeCloseTo(116.5, 6);
  });
  it("computes off", () => {
    expect(solve().off).toBeCloseTo(0.912017, 5);
  });
});
