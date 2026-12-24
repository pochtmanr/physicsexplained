import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/relativity/maxwell-and-the-speed-of-light/maxwell-and-the-speed-of-light-challenge-one-way-and-return";

describe("maxwell-and-the-speed-of-light-challenge-one-way-and-return", () => {
  it("computes one_way", () => {
    expect(solve().one_way).toBeCloseTo(2.862735, 5);
  });
  it("computes round", () => {
    expect(solve().round).toBeCloseTo(0.569068, 5);
  });
  it("computes ratio", () => {
    expect(solve().ratio).toBeCloseTo(0.988081, 5);
  });
});
