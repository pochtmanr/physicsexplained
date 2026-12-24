import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/relativity/maxwell-and-the-speed-of-light/maxwell-and-the-speed-of-light-exam-wave-in-polyethylene";

describe("maxwell-and-the-speed-of-light-exam-wave-in-polyethylene", () => {
  it("computes v", () => {
    expect(solve().v).toBeCloseTo(199861.6387, 3);
  });
  it("computes lambda", () => {
    expect(solve().lambda).toBeCloseTo(1.998616, 5);
  });
  it("computes B", () => {
    expect(solve().B).toBeCloseTo(15.010384, 5);
  });
});
