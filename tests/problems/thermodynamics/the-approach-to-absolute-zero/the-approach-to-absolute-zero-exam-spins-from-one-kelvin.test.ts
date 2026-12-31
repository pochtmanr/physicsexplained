import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-approach-to-absolute-zero/the-approach-to-absolute-zero-exam-spins-from-one-kelvin";

describe("the-approach-to-absolute-zero-exam-spins-from-one-kelvin", () => {
  it("computes x", () => {
    expect(solve().x).toBeCloseTo(1.3425, 4);
  });
  it("computes s", () => {
    expect(solve().s).toBeCloseTo(0.2375, 3);
  });
  it("computes simple", () => {
    expect(solve().simple).toBeCloseTo(25, 6);
  });
  it("computes Tf", () => {
    expect(solve().Tf).toBeCloseTo(26.924, 2);
  });
});
