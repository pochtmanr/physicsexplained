import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/angular-momentum/angular-momentum-medium-clay-dropped-on-a-turntable";

describe("angular-momentum-medium-clay-dropped-on-a-turntable", () => {
  it("computes I_2", () => {
    expect(solve().I_2 / 0.6).toBeCloseTo(1, 4);
  });
  it("computes omega_2", () => {
    expect(solve().omega_2 / 5).toBeCloseTo(1, 4);
  });
});
