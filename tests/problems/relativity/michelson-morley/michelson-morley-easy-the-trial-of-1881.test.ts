import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/michelson-morley/michelson-morley-easy-the-trial-of-1881";

describe("michelson-morley-easy-the-trial-of-1881", () => {
  it("computes waves", () => {
    expect(solve().waves).toBeCloseTo(4000000.0, 2);
  });
  it("computes dN", () => {
    expect(solve().dN).toBeCloseTo(0.0395209, 6);
  });
});
