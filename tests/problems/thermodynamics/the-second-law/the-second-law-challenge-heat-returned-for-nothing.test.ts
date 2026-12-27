import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-second-law/the-second-law-challenge-heat-returned-for-nothing";

describe("the-second-law-challenge-heat-returned-for-nothing", () => {
  it("computes W", () => {
    expect(solve().W).toBeCloseTo(420, 6);
  });
  it("computes Qc", () => {
    expect(solve().Qc).toBeCloseTo(780, 6);
  });
  it("computes net", () => {
    expect(solve().net).toBeCloseTo(-420, 6);
  });
  it("computes dS", () => {
    expect(solve().dS).toBeCloseTo(-0.7, 6);
  });
});
