import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/circular-motion/circular-motion-medium-speed-and-acceleration-on-a-carousel";

describe("circular-motion-medium-speed-and-acceleration-on-a-carousel", () => {
  it("computes omega", () => {
    expect(solve().omega / 0.7853982).toBeCloseTo(1, 4);
  });
  it("computes v", () => {
    expect(solve().v / 3.141593).toBeCloseTo(1, 4);
  });
  it("computes a_c", () => {
    expect(solve().a_c / 2.467401).toBeCloseTo(1, 4);
  });
});
