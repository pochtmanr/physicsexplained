import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-second-law/the-second-law-hard-the-free-refrigerator";

describe("the-second-law-hard-the-free-refrigerator", () => {
  it("computes Qc", () => {
    expect(solve().Qc).toBeCloseTo(2000, 6);
  });
  it("computes Qd", () => {
    expect(solve().Qd).toBeCloseTo(2500, 6);
  });
  it("computes net", () => {
    expect(solve().net).toBeCloseTo(2000, 6);
  });
});
