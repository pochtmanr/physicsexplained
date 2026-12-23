import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/wave-packets-and-group-velocity/wave-packets-and-group-velocity-medium-crest-and-packet";

describe("wave-packets-and-group-velocity-medium-crest-and-packet", () => {
  it("computes k", () => {
    expect(solve().k).toBeCloseTo(12.566, 2);
  });
  it("computes v_g", () => {
    expect(solve().v_g).toBeCloseTo(1.4554, 3);
  });
  it("computes passed", () => {
    expect(solve().passed).toBeCloseTo(100, 0);
  });
});
