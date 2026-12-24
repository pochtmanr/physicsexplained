import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/relativity/maxwell-and-the-speed-of-light/maxwell-and-the-speed-of-light-hard-foucaults-image-shift";

describe("maxwell-and-the-speed-of-light-hard-foucaults-image-shift", () => {
  it("computes dtheta", () => {
    expect(solve().dtheta).toBeCloseTo(0.34113, 4);
  });
  it("computes c", () => {
    expect(solve().c).toBeCloseTo(298235.735, 2);
  });
  it("computes dc", () => {
    expect(solve().dc).toBeCloseTo(4260.5105, 3);
  });
});
