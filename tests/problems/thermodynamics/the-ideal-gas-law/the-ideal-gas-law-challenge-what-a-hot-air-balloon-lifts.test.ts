import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-ideal-gas-law/the-ideal-gas-law-challenge-what-a-hot-air-balloon-lifts";

describe("the-ideal-gas-law-challenge-what-a-hot-air-balloon-lifts", () => {
  it("computes ro", () => {
    expect(solve().ro).toBeCloseTo(1.22543, 4);
  });
  it("computes ri", () => {
    expect(solve().ri).toBeCloseTo(0.946175, 4);
  });
  it("computes m", () => {
    expect(solve().m).toBeCloseTo(781.9, 0);
  });
});
