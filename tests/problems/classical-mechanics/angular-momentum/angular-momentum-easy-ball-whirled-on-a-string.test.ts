import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/angular-momentum/angular-momentum-easy-ball-whirled-on-a-string";

describe("angular-momentum-easy-ball-whirled-on-a-string", () => {
  it("computes omega", () => {
    expect(solve().omega / 6).toBeCloseTo(1, 4);
  });
  it("computes L", () => {
    expect(solve().L / 0.3).toBeCloseTo(1, 4);
  });
});
