import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/energy-and-work/energy-and-work-medium-speed-after-a-push";

describe("energy-and-work-medium-speed-after-a-push", () => {
  it("computes W", () => {
    expect(solve().W / 72).toBeCloseTo(1, 4);
  });
  it("computes v", () => {
    expect(solve().v / 6).toBeCloseTo(1, 4);
  });
});
