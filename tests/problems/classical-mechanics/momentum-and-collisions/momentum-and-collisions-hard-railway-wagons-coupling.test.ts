import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/momentum-and-collisions/momentum-and-collisions-hard-railway-wagons-coupling";

describe("momentum-and-collisions-hard-railway-wagons-coupling", () => {
  it("computes v_f", () => {
    expect(solve().v_f / 1.2).toBeCloseTo(1, 4);
  });
  it("computes KE_lost", () => {
    expect(solve().KE_lost / 21600).toBeCloseTo(1, 4);
  });
});
