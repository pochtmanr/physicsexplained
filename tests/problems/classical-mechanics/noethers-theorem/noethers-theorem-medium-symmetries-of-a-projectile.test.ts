import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/noethers-theorem/noethers-theorem-medium-symmetries-of-a-projectile";

describe("noethers-theorem-medium-symmetries-of-a-projectile", () => {
  it("computes v_top", () => {
    expect(solve().v_top / 16.00001).toBeCloseTo(1, 4);
  });
  it("computes v_h", () => {
    expect(solve().v_h / 17.37623).toBeCloseTo(1, 4);
  });
});
