import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/brownian-motion/brownian-motion-easy-a-grain-for-half-a-minute";

describe("brownian-motion-easy-a-grain-for-half-a-minute", () => {
  it("computes D", () => {
    expect(solve().D).toBeCloseTo(4.293, 2);
  });
  it("computes x", () => {
    expect(solve().x).toBeCloseTo(5.075, 2);
  });
});
