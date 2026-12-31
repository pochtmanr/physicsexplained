import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-approach-to-absolute-zero/the-approach-to-absolute-zero-challenge-stopping-sodium-with-light";

describe("the-approach-to-absolute-zero-challenge-stopping-sodium-with-light", () => {
  it("computes TD", () => {
    expect(solve().TD).toBeCloseTo(235.1, 1);
  });
  it("computes v", () => {
    expect(solve().v).toBeCloseTo(0.29154, 4);
  });
  it("computes N", () => {
    expect(solve().N).toBeCloseTo(20374, -1);
  });
});
