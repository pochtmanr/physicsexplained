import { describe, expect, it } from "vitest";
import {
  FCC_CELL, FCC_REFLECTIONS, NICKEL_PLANE_SPACING, NICKEL_ROW_SPACING, braggAngle, braggPathDifference,
  cubicPlaneSpacing, detectorCurrent, planesIntensity, ringRadius, rowPeakAngle,
} from "@/lib/physics/quantum/electron-diffraction";
import { electronWavelength } from "@/lib/physics/quantum/matter-waves";

const deg = (r: number) => (r * 180) / Math.PI;
const rad = (d: number) => (d * Math.PI) / 180;

describe("Davisson–Germer", () => {
  it("both geometries give 0.165 nm from the 50° peak", () => {
    expect(NICKEL_ROW_SPACING * Math.sin(rad(50)) * 1e9).toBeCloseTo(0.165, 3);
    expect(braggPathDifference(NICKEL_PLANE_SPACING, rad(65)) * 1e9).toBeCloseTo(0.165, 3);
  });
  it("λ = h/p puts the 54 V peak near 51°; no first-order peak below 33 V", () => {
    expect(deg(rowPeakAngle(electronWavelength(54))!)).toBeCloseTo(50.9, 1);
    expect(rowPeakAngle(electronWavelength(32))).toBeNull();
  });
  it("the peak moves toward the beam as the voltage rises", () => {
    expect(rowPeakAngle(electronWavelength(68))!).toBeLessThan(rowPeakAngle(electronWavelength(44))!);
  });
  it("the spur stands above its surroundings at 54 V", () => {
    expect(detectorCurrent(rad(51), 54)).toBeGreaterThan(detectorCurrent(rad(35), 54));
  });
});

describe("Bragg planes and foil rings", () => {
  it("N planes in step give 1, half a wave out gives 0 for even N", () => {
    const theta = braggAngle(1e-10, 2e-10)!;
    expect(planesIntensity(2e-10, theta, 1e-10, 8)).toBeCloseTo(1, 9);
    expect(planesIntensity(2e-10, Math.asin(0.125), 1e-10, 8)).toBeCloseTo(0, 9);
    expect(braggAngle(5e-10, 2e-10)).toBeNull();
  });
  it("gold (111) is 0.2354 nm; ring radii are in the ratio √3 : √4 : √8 for small angles", () => {
    const l = electronWavelength(50e3);
    const r = FCC_REFLECTIONS.map((h) => ringRadius(l, cubicPlaneSpacing(FCC_CELL.gold, h), 0.3)!);
    expect(cubicPlaneSpacing(FCC_CELL.gold, [1, 1, 1]) * 1e9).toBeCloseTo(0.2354, 4);
    expect(r[1]! / r[0]!).toBeCloseTo(Math.sqrt(4 / 3), 3);
    expect(r[2]! / r[0]!).toBeCloseTo(Math.sqrt(8 / 3), 2);
  });
});
