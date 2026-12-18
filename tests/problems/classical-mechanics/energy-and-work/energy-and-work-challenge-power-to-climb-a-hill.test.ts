import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/energy-and-work/energy-and-work-challenge-power-to-climb-a-hill";

describe("energy-and-work-challenge-power-to-climb-a-hill", () => {
  it("computes F_g", () => {
    expect(solve().F_g / 1174.838).toBeCloseTo(1, 4);
  });
  it("computes F_e", () => {
    expect(solve().F_e / 1574.838).toBeCloseTo(1, 4);
  });
  it("computes P", () => {
    expect(solve().P / 23622.56).toBeCloseTo(1, 4);
  });
});
