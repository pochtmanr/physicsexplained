import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-double-slit-one-at-a-time/the-double-slit-one-at-a-time-hard-one-electron-in-flight";

describe("the-double-slit-one-at-a-time-hard-one-electron-in-flight", () => {
  it("computes beta", () => {
    expect(solve().beta).toBeCloseTo(0.41268618, 3);
  });
  it("computes gap", () => {
    expect(solve().gap).toBeCloseTo(123.7233, 3);
  });
  it("computes N", () => {
    expect(solve().N).toBeCloseTo(1.2124, 3);
  });
});
