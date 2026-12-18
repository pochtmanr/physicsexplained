import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/non-inertial-frames/non-inertial-frames-easy-apparent-weight-in-a-rising-lift";

describe("non-inertial-frames-easy-apparent-weight-in-a-rising-lift", () => {
  it("computes F_fict", () => {
    expect(solve().F_fict / 140).toBeCloseTo(1, 4);
  });
  it("computes F_N", () => {
    expect(solve().F_N / 826.4655).toBeCloseTo(1, 4);
  });
});
