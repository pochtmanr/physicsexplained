import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-second-law/the-second-law-exam-an-inventors-claim";

describe("the-second-law-exam-an-inventors-claim", () => {
  it("computes Qc", () => {
    expect(solve().Qc).toBeCloseTo(600, 6);
  });
  it("computes dS", () => {
    expect(solve().dS).toBeCloseTo(-0.625, 6);
  });
  it("computes Wmax", () => {
    expect(solve().Wmax).toBeCloseTo(1200, 6);
  });
});
