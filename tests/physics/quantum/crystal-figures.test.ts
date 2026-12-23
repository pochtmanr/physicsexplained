import { describe, expect, it } from "vitest";
import {
  NICKEL_CELL, RING_SHARES, goldRings, magnetShift, ringSpots, thomsonProduct, tiltedPlaneSpacing, wavelengthInMetal,
} from "@/lib/physics/quantum/crystal-figures";
import {
  NICKEL_PLANE_SPACING, NICKEL_ROW_SPACING, braggPathDifference, cubicPlaneSpacing, rowPeakAngle,
} from "@/lib/physics/quantum/electron-diffraction";
import { electronWavelength } from "@/lib/physics/quantum/matter-waves";

const rad = (d: number) => (d * Math.PI) / 180;

describe("rows and planes are one geometry", () => {
  it("planes through the rows tilted by φ/2 have the spacing 0.91 Å, and 2d sin θ = D sin φ exactly", () => {
    const d = tiltedPlaneSpacing(NICKEL_ROW_SPACING, rad(25));
    expect(d).toBeCloseTo(NICKEL_PLANE_SPACING, 12);
    expect(braggPathDifference(d, rad(65))).toBeCloseTo(NICKEL_ROW_SPACING * Math.sin(rad(50)), 18);
  });
  it("the (331) planes of nickel, 22° from the face, are in step at 54 V if electrons gain about 13 eV", () => {
    const d = cubicPlaneSpacing(NICKEL_CELL, [3, 3, 1]);
    const tilt = Math.acos(7 / Math.sqrt(3 * 19));
    expect(d * 1e10).toBeCloseTo(0.8075, 3);
    expect((tilt * 180) / Math.PI).toBeCloseTo(22, 1);
    const needed = 2 * d * Math.cos(tilt);
    expect(wavelengthInMetal(54, 13) / needed).toBeCloseTo(1, 2);
    expect(wavelengthInMetal(54, 0) / needed).toBeGreaterThan(1.1);
  });
  it("the change of wavelength inside leaves the outside peak on D sin φ = λ", () => {
    expect(NICKEL_ROW_SPACING * Math.sin(rowPeakAngle(electronWavelength(54))!)).toBeCloseTo(electronWavelength(54), 18);
  });
});

describe("Thomson's plate", () => {
  it("rings shrink as the voltage rises and diameter × corrected √V stays put", () => {
    const lo = goldRings(1e4), hi = goldRings(6e4);
    expect(hi[0]!).toBeLessThan(lo[0]!);
    expect(thomsonProduct(hi[0]!, 6e4) / thomsonProduct(lo[0]!, 1e4)).toBeCloseTo(1, 2);
    expect(lo[4]! * 1e3).toBeCloseTo(33.8, 0);
  });
  it("the magnet moves fast electrons less", () => {
    expect(magnetShift(1e4)).toBeCloseTo(7e-3, 9);
    expect(magnetShift(4e4)).toBeLessThan(3.5e-3);
  });
  it("spots are repeatable, nested and shared out as stated", () => {
    expect(RING_SHARES.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
    const many = ringSpots(4000);
    expect(ringSpots(30)).toEqual(many.slice(0, 30));
    expect(many.filter((s) => s.ring === 0).length / 4000).toBeCloseTo(RING_SHARES[0]!, 1);
  });
});
