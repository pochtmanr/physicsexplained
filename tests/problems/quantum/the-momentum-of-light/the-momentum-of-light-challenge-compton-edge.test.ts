import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-momentum-of-light/the-momentum-of-light-challenge-compton-edge";

describe("the-momentum-of-light-challenge-compton-edge", () => {
  it("computes E_back", () => {
    expect(solve().E_back).toBeCloseTo(184.3266, 3);
  });
  it("computes K_max", () => {
    expect(solve().K_max).toBeCloseTo(477.3734, 3);
  });
});
