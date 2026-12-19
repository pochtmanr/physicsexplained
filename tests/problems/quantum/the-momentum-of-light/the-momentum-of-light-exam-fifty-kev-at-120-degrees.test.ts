import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-momentum-of-light/the-momentum-of-light-exam-fifty-kev-at-120-degrees";

describe("the-momentum-of-light-exam-fifty-kev-at-120-degrees", () => {
  it("computes lambda", () => {
    expect(solve().lambda).toBeCloseTo(24.7968, 4);
  });
  it("computes dlambda", () => {
    expect(solve().dlambda).toBeCloseTo(3.639, 6);
  });
  it("computes E_prime", () => {
    expect(solve().E_prime).toBeCloseTo(43.60138, 4);
  });
  it("computes K", () => {
    expect(solve().K).toBeCloseTo(6.39862, 4);
  });
  it("computes phi", () => {
    expect(solve().phi).toBeCloseTo(27.7396, 3);
  });
});
