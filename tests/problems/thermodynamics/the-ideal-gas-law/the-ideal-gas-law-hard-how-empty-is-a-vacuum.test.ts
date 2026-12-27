import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-ideal-gas-law/the-ideal-gas-law-hard-how-empty-is-a-vacuum";

describe("the-ideal-gas-law-hard-how-empty-is-a-vacuum", () => {
  it("computes n", () => {
    expect(solve().n).toBeCloseTo(2414323, -1);
  });
  it("computes d", () => {
    expect(solve().d).toBeCloseTo(74.542, 2);
  });
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(21639, -1);
  });
});
