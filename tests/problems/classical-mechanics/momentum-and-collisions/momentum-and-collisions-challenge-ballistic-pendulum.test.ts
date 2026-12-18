import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/momentum-and-collisions/momentum-and-collisions-challenge-ballistic-pendulum";

describe("momentum-and-collisions-challenge-ballistic-pendulum", () => {
  it("computes V", () => {
    expect(solve().V / 0.9902853).toBeCloseTo(1, 4);
  });
  it("computes v_b", () => {
    expect(solve().v_b / 199.0473).toBeCloseTo(1, 4);
  });
  it("computes f", () => {
    expect(solve().f / 0.9950249).toBeCloseTo(1, 4);
  });
});
