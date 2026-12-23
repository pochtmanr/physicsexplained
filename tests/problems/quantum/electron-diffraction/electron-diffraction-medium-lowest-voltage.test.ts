import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/electron-diffraction/electron-diffraction-medium-lowest-voltage";

describe("electron-diffraction-medium-lowest-voltage", () => {
  it("computes lambda_max", () => {
    expect(solve().lambda_max).toBeCloseTo(0.215, 9);
  });
  it("computes V_min", () => {
    expect(solve().V_min).toBeCloseTo(32.5377, 3);
  });
});
