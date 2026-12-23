import { describe, expect, it } from "vitest";
import { electronWavelength } from "@/lib/physics/quantum/matter-waves";
import {
  LIGHT_LIMIT,
  MICROSCOPES,
  abbeLimit,
  microscopeResolution,
  scherzerResolution,
} from "@/lib/physics/quantum/microscope-resolution";

describe("electron microscope resolution", () => {
  it("matches the stated point resolution of real uncorrected microscopes", () => {
    for (const m of MICROSCOPES) {
      if (m.corrected) continue;
      expect(Math.abs(microscopeResolution(m.volts, m.cs) / m.resolution - 1)).toBeLessThan(0.05);
    }
  });

  it("agrees with a hand calculation at 200 kV and 1.2 mm", () => {
    expect(electronWavelength(200e3)).toBeCloseTo(2.508e-12, 15);
    // (1.2e-3 × (2.508e-12)³)^¼ = 3.710e-10
    expect(microscopeResolution(200e3, 1.2e-3) * 1e9).toBeCloseTo(0.2374, 3);
  });

  it("follows the powers ¼ in Cs and ¾ in wavelength", () => {
    expect(scherzerResolution(2e-12, 16e-3) / scherzerResolution(2e-12, 1e-3)).toBeCloseTo(2, 10);
    expect(scherzerResolution(16e-12, 1e-3) / scherzerResolution(1e-12, 1e-3)).toBeCloseTo(8, 10);
  });

  it("stays above the wavelength and below the light limit over the figure's range", () => {
    for (let e = 4; e <= 6.3; e += 0.1) {
      for (const cs of [0.3e-3, 5e-3]) {
        const d = microscopeResolution(10 ** e, cs);
        expect(d).toBeGreaterThan(20 * electronWavelength(10 ** e));
        expect(d).toBeLessThan(LIGHT_LIMIT / 100);
      }
    }
  });

  it("puts every corrected microscope above the wavelength", () => {
    for (const m of MICROSCOPES) expect(m.resolution).toBeGreaterThan(electronWavelength(m.volts));
  });

  it("puts the light microscope near 200 nm", () => {
    expect(LIGHT_LIMIT * 1e9).toBeCloseTo(196.4, 1);
    expect(abbeLimit(400e-9, 1)).toBeCloseTo(200e-9, 15);
  });
});
