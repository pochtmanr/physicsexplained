import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-clausius-clapeyron-relation/the-clausius-clapeyron-relation-exam-the-pressure-cooker";

describe("the-clausius-clapeyron-relation-exam-the-pressure-cooker", () => {
  it("computes slope", () => {
    expect(solve().slope).toBeCloseTo(3.558, 3);
  });
  it("computes line", () => {
    expect(solve().line).toBeCloseTo(28.4785, 3);
  });
  it("computes curve", () => {
    expect(solve().curve).toBeCloseTo(20.8423, 3);
  });
});
