import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/electron-diffraction/electron-diffraction-challenge-inner-potential";

describe("electron-diffraction-challenge-inner-potential", () => {
  it("computes lambda_in", () => {
    expect(solve().lambda_in).toBeCloseTo(0.14974, 5);
  });
  it("computes V_in", () => {
    expect(solve().V_in).toBeCloseTo(67.0791, 2);
  });
  it("computes V_0", () => {
    expect(solve().V_0).toBeCloseTo(13.0791, 2);
  });
});
