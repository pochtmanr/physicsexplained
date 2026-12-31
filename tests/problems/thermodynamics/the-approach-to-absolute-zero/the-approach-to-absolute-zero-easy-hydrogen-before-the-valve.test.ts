import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-approach-to-absolute-zero/the-approach-to-absolute-zero-easy-hydrogen-before-the-valve";

describe("the-approach-to-absolute-zero-easy-hydrogen-before-the-valve", () => {
  it("computes Tinv", () => {
    expect(solve().Tinv).toBeCloseTo(224.28, 1);
  });
  it("computes drop", () => {
    expect(solve().drop).toBeCloseTo(75.72, 1);
  });
});
