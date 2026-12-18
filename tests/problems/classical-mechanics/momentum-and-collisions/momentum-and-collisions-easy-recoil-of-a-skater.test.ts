import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/momentum-and-collisions/momentum-and-collisions-easy-recoil-of-a-skater";

describe("momentum-and-collisions-easy-recoil-of-a-skater", () => {
  it("computes p_b", () => {
    expect(solve().p_b / 18).toBeCloseTo(1, 4);
  });
  it("computes v_s", () => {
    expect(solve().v_s / 0.3).toBeCloseTo(1, 4);
  });
});
