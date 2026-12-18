import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/circular-motion/circular-motion-hard-fastest-speed-on-a-flat-bend";

describe("circular-motion-hard-fastest-speed-on-a-flat-bend", () => {
  it("computes F_max", () => {
    expect(solve().F_max / 8237.586).toBeCloseTo(1, 4);
  });
  it("computes v_max", () => {
    expect(solve().v_max / 20.29481).toBeCloseTo(1, 4);
  });
});
