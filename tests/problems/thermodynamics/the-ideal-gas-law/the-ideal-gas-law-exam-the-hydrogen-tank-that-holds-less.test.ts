import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-ideal-gas-law/the-ideal-gas-law-exam-the-hydrogen-tank-that-holds-less";

describe("the-ideal-gas-law-exam-the-hydrogen-tank-that-holds-less", () => {
  it("computes ideal", () => {
    expect(solve().ideal).toBeCloseTo(7.07201, 4);
  });
  it("computes m", () => {
    expect(solve().m).toBeCloseTo(4.88062, 4);
  });
  it("computes less", () => {
    expect(solve().less).toBeCloseTo(30.9869, 3);
  });
});
