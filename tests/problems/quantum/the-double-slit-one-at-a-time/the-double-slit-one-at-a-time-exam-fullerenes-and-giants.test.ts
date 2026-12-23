import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-double-slit-one-at-a-time/the-double-slit-one-at-a-time-exam-fullerenes-and-giants";

describe("the-double-slit-one-at-a-time-exam-fullerenes-and-giants", () => {
  it("computes lambda", () => {
    expect(solve().lambda).toBeCloseTo(2.51914, 3);
  });
  it("computes dy", () => {
    expect(solve().dy).toBeCloseTo(31.4893, 3);
  });
  it("computes v_M", () => {
    expect(solve().v_M).toBeCloseTo(301.16, 1);
  });
});
