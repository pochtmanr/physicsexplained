import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/michelson-morley/michelson-morley-exam-joos-at-jena";

describe("michelson-morley-exam-joos-at-jena", () => {
  it("computes change", () => {
    expect(solve().change).toBeCloseTo(0.75987, 4);
  });
  it("computes vmax", () => {
    expect(solve().vmax).toBeCloseTo(1.52883, 4);
  });
  it("computes fast", () => {
    expect(solve().fast).toBeCloseTo(38.50582, 3);
  });
});
