import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/internal-energy-and-the-first-law/internal-energy-and-the-first-law-easy-gas-lifts-a-piston";

describe("internal-energy-and-the-first-law-easy-gas-lifts-a-piston", () => {
  it("computes dU", () => {
    expect(solve().dU).toBeCloseTo(430, 6);
  });
  it("computes dT", () => {
    expect(solve().dT).toBeCloseTo(20.673, 2);
  });
});
