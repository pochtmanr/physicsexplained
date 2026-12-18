import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/non-inertial-frames/non-inertial-frames-hard-spin-rate-of-a-space-station";

describe("non-inertial-frames-hard-spin-rate-of-a-space-station", () => {
  it("computes omega", () => {
    expect(solve().omega / 0.3131557).toBeCloseTo(1, 4);
  });
  it("computes T", () => {
    expect(solve().T / 20.06409).toBeCloseTo(1, 4);
  });
  it("computes v", () => {
    expect(solve().v / 31.31557).toBeCloseTo(1, 4);
  });
});
