import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/angular-momentum/angular-momentum-hard-skater-pulling-in-her-arms";

describe("angular-momentum-hard-skater-pulling-in-her-arms", () => {
  it("computes omega_2", () => {
    expect(solve().omega_2 / 10).toBeCloseTo(1, 4);
  });
  it("computes KE_1", () => {
    expect(solve().KE_1 / 24).toBeCloseTo(1, 4);
  });
  it("computes W", () => {
    expect(solve().W / 36).toBeCloseTo(1, 4);
  });
});
