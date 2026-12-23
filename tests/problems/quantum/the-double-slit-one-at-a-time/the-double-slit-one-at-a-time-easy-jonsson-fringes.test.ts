import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-double-slit-one-at-a-time/the-double-slit-one-at-a-time-easy-jonsson-fringes";

describe("the-double-slit-one-at-a-time-easy-jonsson-fringes", () => {
  it("computes dy", () => {
    expect(solve().dy).toBeCloseTo(0.938, 6);
  });
  it("computes image", () => {
    expect(solve().image).toBeCloseTo(0.0938, 7);
  });
});
