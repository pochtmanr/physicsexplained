import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/michelson-morley/michelson-morley-hard-how-much-wind-is-left";

describe("michelson-morley-hard-how-much-wind-is-left", () => {
  it("computes v1", () => {
    expect(solve().v1).toBeCloseTo(6.7037, 3);
  });
  it("computes part", () => {
    expect(solve().part).toBeCloseTo(0.22496, 4);
  });
  it("computes v2", () => {
    expect(solve().v2).toBeCloseTo(4.7403, 3);
  });
});
