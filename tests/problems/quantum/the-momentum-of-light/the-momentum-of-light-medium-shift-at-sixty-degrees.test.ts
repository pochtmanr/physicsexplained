import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-momentum-of-light/the-momentum-of-light-medium-shift-at-sixty-degrees";

describe("the-momentum-of-light-medium-shift-at-sixty-degrees", () => {
  it("computes dlambda", () => {
    expect(solve().dlambda).toBeCloseTo(1.213, 6);
  });
  it("computes lambda_prime", () => {
    expect(solve().lambda_prime).toBeCloseTo(72.313, 6);
  });
});
