import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/michelson-morley/michelson-morley-medium-the-swimmers-race";

describe("michelson-morley-medium-the-swimmers-race", () => {
  it("computes along", () => {
    expect(solve().along).toBeCloseTo(125, 9);
  });
  it("computes across", () => {
    expect(solve().across).toBeCloseTo(100, 9);
  });
  it("computes lead", () => {
    expect(solve().lead).toBeCloseTo(25, 9);
  });
});
