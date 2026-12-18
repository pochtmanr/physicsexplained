import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/angular-momentum/angular-momentum-challenge-comet-speed-at-its-farthest-point";

describe("angular-momentum-challenge-comet-speed-at-its-farthest-point", () => {
  it("computes v_a", () => {
    expect(solve().v_a / 913.5238).toBeCloseTo(1, 4);
  });
  it("computes A_rate", () => {
    expect(solve().A_rate / 2.398e+15).toBeCloseTo(1, 4);
  });
});
