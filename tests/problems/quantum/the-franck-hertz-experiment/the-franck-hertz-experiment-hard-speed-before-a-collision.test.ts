import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-franck-hertz-experiment/the-franck-hertz-experiment-hard-speed-before-a-collision";

describe("the-franck-hertz-experiment-hard-speed-before-a-collision", () => {
  it("computes the threshold speed ≈ 1.31 × 10⁶ m/s", () => {
    expect(solve().v / 1e6).toBeCloseTo(1.3116, 3);
  });

  it("leaves 2.22 eV after two collisions", () => {
    expect(solve().K).toBeCloseTo(2.22, 6);
  });
});
