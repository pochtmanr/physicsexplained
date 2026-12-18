import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/circular-motion/circular-motion-easy-centripetal-acceleration-of-a-car";

describe("circular-motion-easy-centripetal-acceleration-of-a-car", () => {
  it("computes a_c", () => {
    expect(solve().a_c / 8).toBeCloseTo(1, 4);
  });
});
