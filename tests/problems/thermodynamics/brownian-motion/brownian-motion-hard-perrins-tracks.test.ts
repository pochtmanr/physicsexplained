import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/brownian-motion/brownian-motion-hard-perrins-tracks";

describe("brownian-motion-hard-perrins-tracks", () => {
  it("computes D", () => {
    expect(solve().D).toBeCloseTo(0.83667, 4);
  });
  it("computes k", () => {
    expect(solve().k).toBeCloseTo(1.2682, 3);
  });
  it("computes N", () => {
    expect(solve().N).toBeCloseTo(6.5558, 3);
  });
});
