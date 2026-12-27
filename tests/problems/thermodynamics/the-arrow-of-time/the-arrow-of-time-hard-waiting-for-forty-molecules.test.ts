import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-arrow-of-time/the-arrow-of-time-hard-waiting-for-forty-molecules";

describe("the-arrow-of-time-hard-waiting-for-forty-molecules", () => {
  it("computes tau", () => {
    expect(solve().tau).toBeCloseTo(0.210084, 5);
  });
  it("computes t", () => {
    expect(solve().t / 1e8).toBeCloseTo(2.30990, 4);
  });
  it("computes years", () => {
    expect(solve().years).toBeCloseTo(7.31963, 4);
  });
});
