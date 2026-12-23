import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/wave-packets-and-group-velocity/wave-packets-and-group-velocity-hard-c60-behind-a-slit";

describe("wave-packets-and-group-velocity-hard-c60-behind-a-slit", () => {
  it("computes dv", () => {
    expect(solve().dv).toBeCloseTo(2.7739, 3);
  });
  it("computes t", () => {
    expect(solve().t).toBeCloseTo(6, 3);
  });
  it("computes sigma", () => {
    expect(solve().sigma).toBeCloseTo(16.644, 2);
  });
});
