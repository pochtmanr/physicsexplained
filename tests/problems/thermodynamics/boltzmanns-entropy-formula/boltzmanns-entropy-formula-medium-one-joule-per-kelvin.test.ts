import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/boltzmanns-entropy-formula/boltzmanns-entropy-formula-medium-one-joule-per-kelvin";

describe("boltzmanns-entropy-formula-medium-one-joule-per-kelvin", () => {
  it("computes r", () => {
    expect(solve().r).toBeCloseTo(1.12781, 4);
  });
  it("computes p", () => {
    expect(solve().p).toBeCloseTo(3.14478, 4);
  });
});
