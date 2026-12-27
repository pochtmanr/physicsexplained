import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/boltzmanns-entropy-formula/boltzmanns-entropy-formula-easy-a-hundred-tiny-magnets";

describe("boltzmanns-entropy-formula-easy-a-hundred-tiny-magnets", () => {
  it("computes ln", () => {
    expect(solve().ln).toBeCloseTo(69.315, 2);
  });
  it("computes S", () => {
    expect(solve().S).toBeCloseTo(9.572, 2);
  });
});
