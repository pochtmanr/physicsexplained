import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/internal-energy-and-the-first-law/internal-energy-and-the-first-law-challenge-auditing-an-engine";

describe("internal-energy-and-the-first-law-challenge-auditing-an-engine", () => {
  it("computes Qw", () => {
    expect(solve().Qw).toBeCloseTo(1.75812, 5);
  });
  it("computes P", () => {
    expect(solve().P).toBeCloseTo(8.8647, 3);
  });
  it("computes excess", () => {
    expect(solve().excess).toBeCloseTo(3.1353, 3);
  });
});
