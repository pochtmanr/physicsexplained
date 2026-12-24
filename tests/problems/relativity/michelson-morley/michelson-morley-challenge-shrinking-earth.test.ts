import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/michelson-morley/michelson-morley-challenge-shrinking-earth";

describe("michelson-morley-challenge-shrinking-earth", () => {
  it("computes part", () => {
    expect(solve().part).toBeCloseTo(4.94011, 4);
  });
  it("computes arm", () => {
    expect(solve().arm).toBeCloseTo(54.3412, 3);
  });
  it("computes earth", () => {
    expect(solve().earth).toBeCloseTo(6.29469, 4);
  });
});
