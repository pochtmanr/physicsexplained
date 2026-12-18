import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/momentum-and-collisions/momentum-and-collisions-medium-force-on-a-bouncing-ball";

describe("momentum-and-collisions-medium-force-on-a-bouncing-ball", () => {
  it("computes J", () => {
    expect(solve().J / 5.25).toBeCloseTo(1, 4);
  });
  it("computes F", () => {
    expect(solve().F / 1050).toBeCloseTo(1, 4);
  });
});
