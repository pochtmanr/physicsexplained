import { describe, expect, it } from "vitest";
import { energyDensity, energyStored, sphereCapacitance } from "@/lib/physics/capacitance";
import { EARTH_RADIUS_M } from "@/lib/physics/constants";
import { rcCharge, rcDischarge } from "@/lib/physics/electromagnetism/rc-circuits";
import {
  ballEnergyShare, ballField, ballFieldEnergy, chargeTime, coaxialCapacitancePerMetre, constantCurrentVoltage, jarCapacitance,
  jarCharging, parallelCapacitance, plateSideFor, seriesCapacitance, smoothedMinimum, smoothedVoltage,
} from "@/lib/physics/dictionary-capacitors";

describe("capacitance of simple shapes", () => {
  it("gives 1.11 pF per centimetre of radius and about 709 µF for the Earth", () => {
    expect(sphereCapacitance(0.01) * 1e12).toBeCloseTo(1.113, 3);
    expect(sphereCapacitance(EARTH_RADIUS_M) * 1e6).toBeCloseTo(708.9, 0);
  });
  it("gives 55.6 pF/m over ln(b/a) for a cable", () => {
    expect(coaxialCapacitancePerMetre(1, Math.E) * 1e12).toBeCloseTo(55.63, 2);
    // Polyethylene, b/a = 3.5: about 100 pF/m.
    expect(coaxialCapacitancePerMetre(1, 3.5, 2.25) * 1e12).toBeCloseTo(99.9, 1);
  });
  it("adds side by side and adds reciprocals one after another", () => {
    expect(parallelCapacitance([2, 6])).toBe(8);
    expect(seriesCapacitance([2, 6])).toBeCloseTo(1.5, 12);
    expect(seriesCapacitance([4, 4])).toBeCloseTo(2, 12);
  });
  it("needs plates 10.6 km wide for one farad across 1 mm of air", () => {
    expect(plateSideFor(1, 1e-3) / 1000).toBeCloseTo(10.63, 2);
  });
  it("gives a pint-sized jar a little under a nanofarad", () => {
    expect(jarCapacitance(0.08, 0.1, 0.002, 5) * 1e12).toBeCloseTo(667.6, 0);
  });
});

describe("smoothing", () => {
  it("is the bare rectified sine without a capacitor", () => {
    expect(smoothedVoltage(0.005, 12, 50, 100, 0)).toBeCloseTo(12, 9);
    expect(smoothedMinimum(12, 50, 100, 0)).toBe(0);
  });
  it("is continuous, never below the source, and dips to the stated minimum", () => {
    const at = (t: number) => smoothedVoltage(t, 12, 50, 100, 1e-3);
    let low = 99;
    for (let t = 0; t < 0.02; t += 1e-5) {
      expect(at(t)).toBeGreaterThanOrEqual(12 * Math.abs(Math.sin(2 * Math.PI * 50 * t)) - 1e-9);
      expect(Math.abs(at(t + 1e-5) - at(t))).toBeLessThan(0.05);
      low = Math.min(low, at(t));
    }
    expect(low).toBeCloseTo(smoothedMinimum(12, 50, 100, 1e-3), 2);
    // Rough rule: ripple ≈ V T/(2RC) with T/2 = 10 ms, a little too large.
    expect(12 - low).toBeGreaterThan(0.8);
    expect(12 - low).toBeLessThan(1.2);
  });
});

describe("Leyden jar on a machine", () => {
  const jar = 667.6e-12;
  it("fills at a steady rate when earthed and stops at the limit", () => {
    const half = jarCharging(3.338, 2e-6, jar, 1e-11, true, 2e4);
    expect(half.V).toBeCloseTo(1e4, 0);
    const end = jarCharging(60, 2e-6, jar, 1e-11, true, 2e4);
    expect(end.V).toBe(2e4);
    expect(end.energy).toBeCloseTo(energyStored(jar, 2e4), 9);
  });
  it("takes hardly any charge when the outer coating is insulated", () => {
    const end = jarCharging(60, 2e-6, jar, 1e-11, false, 2e4);
    expect(end.V).toBe(2e4);
    expect(end.q * 1e6).toBeCloseTo(0.197, 3);
    expect(end.glass).toBeCloseTo(295, 0);
  });
});

describe("energy in the field of a ball", () => {
  it("adds up shell by shell to kQ²/2R", () => {
    const Q = 1e-7;
    const R = 0.1;
    let sum = 0;
    const n = 20000;
    for (let i = 0; i < n; i++) {
      const r0 = R * Math.pow(1000, i / n);
      const r1 = R * Math.pow(1000, (i + 1) / n);
      const r = (r0 + r1) / 2;
      sum += energyDensity(ballField(Q, R, r)) * 4 * Math.PI * r * r * (r1 - r0);
    }
    expect(sum / (ballFieldEnergy(Q, R) * ballEnergyShare(R, 1000 * R))).toBeCloseTo(1, 4);
    expect(ballFieldEnergy(Q, R)).toBeCloseTo(energyStored(sphereCapacitance(R), 8987.55), 7);
    expect(ballEnergyShare(R, 2 * R)).toBe(0.5);
    expect(ballField(Q, R, 0.05)).toBe(0);
  });
});

describe("charging", () => {
  it("one ampere for one second raises one farad by one volt", () => {
    expect(constantCurrentVoltage(1, 1, 1)).toBe(1);
  });
  it("reaches 63.2% after one RC, half after 0.693 RC and 99% after 4.6 RC", () => {
    const [R, C] = [1e4, 1e-4];
    expect(rcCharge(1, R, C, chargeTime(0.8, R, C))).toBeCloseTo(0.8, 12);
    expect(chargeTime(1 - Math.exp(-1), R, C)).toBeCloseTo(1, 12);
    expect(chargeTime(0.5, R, C)).toBeCloseTo(0.6931, 4);
    expect(chargeTime(0.99, R, C)).toBeCloseTo(4.605, 3);
    expect(rcDischarge(1, R, C, chargeTime(0.9, R, C))).toBeCloseTo(0.1, 12);
  });
});
