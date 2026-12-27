import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/brownian-motion/brownian-motion-exam-sizing-a-nanoparticle";

describe("brownian-motion-exam-sizing-a-nanoparticle", () => {
  it("computes D", () => {
    expect(solve().D).toBeCloseTo(4.9, 6);
  });
  it("computes r", () => {
    expect(solve().r).toBeCloseTo(50.06, 1);
  });
  it("computes dr", () => {
    expect(solve().dr).toBeCloseTo(2.503, 2);
  });
});
