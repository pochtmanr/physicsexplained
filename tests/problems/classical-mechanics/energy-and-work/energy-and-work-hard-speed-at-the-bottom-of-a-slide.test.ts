import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/energy-and-work/energy-and-work-hard-speed-at-the-bottom-of-a-slide";

describe("energy-and-work-hard-speed-at-the-bottom-of-a-slide", () => {
  it("computes PE", () => {
    expect(solve().PE / 1470.997).toBeCloseTo(1, 4);
  });
  it("computes v", () => {
    expect(solve().v / 9.902853).toBeCloseTo(1, 4);
  });
  it("computes E_lost", () => {
    expect(solve().E_lost / 510.9975).toBeCloseTo(1, 4);
  });
});
