import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/electron-diffraction/electron-diffraction-hard-three-probes-one-wavelength";

describe("electron-diffraction-hard-three-probes-one-wavelength", () => {
  it("computes E_x", () => {
    expect(solve().E_x).toBeCloseTo(7.51418, 4);
  });
  it("computes K_e", () => {
    expect(solve().K_e).toBeCloseTo(55.2475, 3);
  });
  it("computes K_n", () => {
    expect(solve().K_n).toBeCloseTo(30.0472, 3);
  });
});
