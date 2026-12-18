import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/energy-and-work/energy-and-work-easy-work-done-pulling-a-crate";

describe("energy-and-work-easy-work-done-pulling-a-crate", () => {
  it("computes F_par", () => {
    expect(solve().F_par / 43.30124).toBeCloseTo(1, 4);
  });
  it("computes W", () => {
    expect(solve().W / 346.4099).toBeCloseTo(1, 4);
  });
});
