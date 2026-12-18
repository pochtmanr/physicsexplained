import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/non-inertial-frames/non-inertial-frames-medium-pendulum-in-an-accelerating-car";

describe("non-inertial-frames-medium-pendulum-in-an-accelerating-car", () => {
  it("computes theta", () => {
    expect(solve().theta / 0.2968744).toBeCloseTo(1, 4);
  });
  it("computes F_T", () => {
    expect(solve().F_T / 2.051052).toBeCloseTo(1, 4);
  });
});
