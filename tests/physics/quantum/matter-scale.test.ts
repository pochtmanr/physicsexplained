import { describe, expect, it } from "vitest";
import { ELECTRON_MASS, ELECTRON_VOLT } from "@/lib/physics/constants";
import {
  BODY_MASS, BODY_SPEED, REFERENCE_SIZES, kineticFromSpeed, lightWavelengthEv, orbitLapAverage,
  windowExponent, type MatterBody,
} from "@/lib/physics/quantum/matter-scale";
import { orbitClosure, wavelengthFromSpeed } from "@/lib/physics/quantum/matter-waves";

describe("bodies and sizes", () => {
  it("a 145 g ball at 40 m/s has a wavelength of 1.14 × 10⁻³⁴ m", () => {
    expect(wavelengthFromSpeed(BODY_MASS.ball, 40) * 1e34).toBeCloseTo(1.142, 3);
  });
  it("the starting electron has 100 eV; slow speeds keep ½mv²", () => {
    expect(kineticFromSpeed(ELECTRON_MASS, 5.93e6) / ELECTRON_VOLT).toBeCloseTo(100, 0);
    expect(kineticFromSpeed(0.145, 40)).toBeCloseTo(116, 6);
  });
  it("every particle setting stays on the ruler, 1 fm to 1 mm; the ball above 10⁻³⁶ m", () => {
    for (const body of Object.keys(BODY_SPEED) as MatterBody[]) {
      const { min, max } = BODY_SPEED[body];
      const lo = wavelengthFromSpeed(BODY_MASS[body], max);
      const hi = wavelengthFromSpeed(BODY_MASS[body], min);
      expect(lo).toBeGreaterThan(body === "ball" ? 1e-36 : 1e-15);
      expect(hi).toBeLessThan(1e-3);
    }
  });
  it("sizes run upwards from a 14 fm nucleus", () => {
    expect(REFERENCE_SIZES[0].size * 1e15).toBeCloseTo(13.97, 1);
    for (let i = 1; i < REFERENCE_SIZES.length; i++) {
      expect(REFERENCE_SIZES[i].size).toBeGreaterThan(REFERENCE_SIZES[i - 1].size);
    }
  });
  it("the window holds 1 to 10 waves", () => {
    for (const l of [1e-10, 1.23e-10, 9.9e-10, 1.14e-34, 7e-7]) {
      const waves = 10 ** windowExponent(l) / l;
      expect(waves).toBeGreaterThan(1);
      expect(waves).toBeLessThan(10.001);
    }
  });
  it("light of 2.48 eV has 500 nm", () => {
    expect(lightWavelengthEv(2.47968) * 1e9).toBeCloseTo(500, 2);
  });
});

describe("orbitLapAverage", () => {
  it("equals the direct sum of the laps", () => {
    for (const waves of [1, 2.5, 3, 3.1, 3.37, 4.95, 5.6]) {
      for (const laps of [1, 2, 5, 12]) {
        for (const theta of [0, 0.7, 3, 6]) {
          let sum = 0;
          for (let j = 0; j < laps; j++) sum += Math.cos(waves * (theta + 2 * Math.PI * j));
          expect(orbitLapAverage(waves, laps, theta)).toBeCloseTo(sum / laps, 9);
        }
      }
    }
  });
  it("3.1 waves cancel exactly after ten laps, 3.5 after two", () => {
    expect(orbitClosure(3.1, 10)).toBeCloseTo(0, 9);
    expect(orbitClosure(3.5, 2)).toBeCloseTo(0, 9);
  });
});
