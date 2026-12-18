import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/momentum-and-collisions/momentum-and-collisions-exam-elastic-collision-with-a-heavier-glider";

describe("momentum-and-collisions-exam-elastic-collision-with-a-heavier-glider", () => {
  it("computes u_1", () => {
    expect(solve().u_1 / 2).toBeCloseTo(1, 4);
  });
  it("computes u_2", () => {
    expect(solve().u_2 / 4).toBeCloseTo(1, 4);
  });
  it("computes f", () => {
    expect(solve().f / 0.8888889).toBeCloseTo(1, 4);
  });
});
