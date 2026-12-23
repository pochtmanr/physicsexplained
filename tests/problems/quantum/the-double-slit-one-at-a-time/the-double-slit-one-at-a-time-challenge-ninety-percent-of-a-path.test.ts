import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-double-slit-one-at-a-time/the-double-slit-one-at-a-time-challenge-ninety-percent-of-a-path";

describe("the-double-slit-one-at-a-time-challenge-ninety-percent-of-a-path", () => {
  it("computes D", () => {
    expect(solve().D).toBeCloseTo(0.8, 9);
  });
  it("computes V", () => {
    expect(solve().V).toBeCloseTo(0.6, 9);
  });
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(0.25, 9);
  });
});
