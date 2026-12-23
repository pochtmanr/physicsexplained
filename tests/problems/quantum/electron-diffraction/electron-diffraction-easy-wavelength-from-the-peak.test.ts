import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/electron-diffraction/electron-diffraction-easy-wavelength-from-the-peak";

describe("electron-diffraction-easy-wavelength-from-the-peak", () => {
  it("computes lambda_meas", () => {
    expect(solve().lambda_meas).toBeCloseTo(0.1647, 4);
  });
  it("computes lambda_pred", () => {
    expect(solve().lambda_pred).toBeCloseTo(0.16689, 5);
  });
});
