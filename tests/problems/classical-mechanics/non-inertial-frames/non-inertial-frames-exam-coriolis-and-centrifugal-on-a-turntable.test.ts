import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/non-inertial-frames/non-inertial-frames-exam-coriolis-and-centrifugal-on-a-turntable";

describe("non-inertial-frames-exam-coriolis-and-centrifugal-on-a-turntable", () => {
  it("computes F_cor", () => {
    expect(solve().F_cor / 1.2).toBeCloseTo(1, 4);
  });
  it("computes F_cf", () => {
    expect(solve().F_cf / 0.45).toBeCloseTo(1, 4);
  });
  it("computes a_cor", () => {
    expect(solve().a_cor / 12).toBeCloseTo(1, 4);
  });
});
