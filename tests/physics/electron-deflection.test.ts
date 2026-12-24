import { describe, expect, it } from "vitest";
import { ELECTRON_MASS, ELEMENTARY_CHARGE } from "@/lib/physics/constants";
import { deflectElectron, electronAt, electronSpeed, gravityDrop, type DeflectionTube } from "@/lib/physics/electron-deflection";
import { solve } from "@/lib/problems/electromagnetism/the-electric-field/the-electric-field-exam-electron-between-deflection-plates";

const tube: DeflectionTube = { accelVoltage: 1140, plateVoltage: 300, plateLength: 0.04, gap: 0.02, screenDistance: 0.1 };

describe("electron deflection", () => {
  it("matches the page's exam problem", () => {
    const d = deflectElectron(tube);
    const exam = solve();
    expect(d.speed).toBeCloseTo(2.0e7, -5);
    expect(d.field).toBeCloseTo(1.5e4, 6);
    expect(d.acceleration / exam.a).toBeCloseTo(1, 2);
    expect(d.timeInPlates * 1e9).toBeCloseTo(exam.t, 1);
    expect(d.exitY * 1e3).toBeCloseTo(exam.y, 1);
  });

  it("lands where the closed form says, whatever the charge and mass", () => {
    const d = deflectElectron(tube);
    const { plateVoltage: vd, accelVoltage: va, plateLength: l, gap, screenDistance: s } = tube;
    expect(d.screenY).toBeCloseTo(((vd * l) / (2 * gap * va)) * (l / 2 + s), 12);
    expect(d.screenY! * 1e3).toBeCloseTo(31.6, 1);
  });

  it("leaves along a line that points back to the middle of the plates", () => {
    const d = deflectElectron(tube);
    expect(d.exitY / d.exitSlope).toBeCloseTo(tube.plateLength / 2, 12);
  });

  it("turns over with the plate voltage and vanishes at zero", () => {
    const up = deflectElectron(tube);
    expect(deflectElectron({ ...tube, plateVoltage: -300 }).screenY).toBeCloseTo(-up.screenY!, 15);
    const flat = deflectElectron({ ...tube, plateVoltage: 0 });
    expect(flat.screenY).toBe(0);
    expect(flat.hitsPlate).toBe(false);
  });

  it("stops at the plate when the plates are too long", () => {
    const d = deflectElectron({ ...tube, plateLength: 0.06 });
    expect(d.hitsPlate).toBe(true);
    expect(d.screenY).toBeNull();
    expect(d.exitY).toBeCloseTo(tube.gap / 2, 12);
    expect(d.speed * d.timeInPlates).toBeLessThan(0.06);
  });

  it("follows a continuous path with a continuous slope", () => {
    const d = deflectElectron(tube);
    const before = electronAt(d, d.timeInPlates * (1 - 1e-9));
    const after = electronAt(d, d.timeInPlates * (1 + 1e-9));
    expect(after.y).toBeCloseTo(before.y, 9);
    expect(after.vy / before.vy).toBeCloseTo(1, 6);
    expect(electronAt(d, -1e-9).y).toBeCloseTo(0, 15);
    expect(electronAt(d, d.timeTotal).y).toBeCloseTo(d.screenY!, 12);
    expect(electronAt(d, d.timeTotal).x).toBeCloseTo(0.14, 12);
  });

  it("stays slow enough for Newton's mechanics up to 3 kV", () => {
    const c = 2.99792458e8;
    const gamma = 1 + (ELEMENTARY_CHARGE * 3000) / (ELECTRON_MASS * c * c);
    const exact = c * Math.sqrt(1 - 1 / gamma ** 2);
    expect(Math.abs(electronSpeed(3000) / exact - 1)).toBeLessThan(0.005);
  });

  it("gives gravity a drop smaller than a proton", () => {
    const drop = gravityDrop(deflectElectron(tube).timeTotal);
    expect(drop).toBeCloseTo(2.4e-16, 17);
    expect(drop).toBeLessThan(8.4e-16);
  });
});
