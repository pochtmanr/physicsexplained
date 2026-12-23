import { describe, expect, it } from "vitest";
import {
  HITACHI, biprismDeflection, biprismFringe, biprismIntensity, biprismWavelength, overlapWidth, rayAtPlane,
  virtualSourceSeparation,
} from "@/lib/physics/quantum/electron-biprism";
import { H_BAR, SPEED_OF_LIGHT, ELECTRON_VOLT } from "@/lib/physics/constants";

const at = (filamentVolts: number, beamVolts = HITACHI.beamVolts) => ({ ...HITACHI, filamentVolts, beamVolts });

describe("electron biprism", () => {
  it("the paper's own example: v = c/2, 10 V gives fringes 900 Å apart for a plane wave", () => {
    const kx = (Math.PI * ELECTRON_VOLT * 10) / (H_BAR * (SPEED_OF_LIGHT / 2) * Math.log(HITACHI.b / HITACHI.a));
    expect((Math.PI / kx) * 1e10).toBeGreaterThan(890);
    expect((Math.PI / kx) * 1e10).toBeLessThan(920);
    // Same formula through the module: α·p/ħ = kx apart from the true speed, 0.413c.
    expect((biprismWavelength(HITACHI) / (2 * biprismDeflection(HITACHI))) * 1e10).toBeCloseTo(750, 0);
  });
  it("Hitachi's setting: 5.36 pm, 36 µrad, halves crossing at 8 µrad, fringes 0.7 µm apart as reported", () => {
    expect(biprismWavelength(HITACHI) * 1e12).toBeCloseTo(5.355, 3);
    expect(biprismDeflection(HITACHI) * 1e6).toBeCloseTo(35.7, 1);
    expect((biprismWavelength(HITACHI) / biprismFringe(HITACHI)!) * 1e6).toBeCloseTo(8, 0);
    expect(biprismFringe(HITACHI)! * 1e6).toBeCloseTo(0.675, 3);
    // The paper's ratio of distances, 6, gives finer fringes with the true speed.
    expect(biprismFringe({ ...HITACHI, lPrime: 6 * HITACHI.l })! * 1e6).toBeCloseTo(0.525, 3);
  });
  it("fringe spacing is that of two slits at the virtual sources", () => {
    const d = virtualSourceSeparation(HITACHI);
    expect(biprismFringe(HITACHI)).toBeCloseTo((biprismWavelength(HITACHI) * (HITACHI.l + HITACHI.lPrime)) / d, 15);
  });
  it("twice the voltage halves the spacing", () => {
    expect(biprismFringe(at(20))! / biprismFringe(at(10))!).toBeCloseTo(0.5, 9);
  });
  it("needs about 3.9 V before the halves meet; a negative voltage parts them", () => {
    expect(overlapWidth(at(3.9))).toBe(0);
    expect(overlapWidth(at(4))).toBeGreaterThan(0);
    expect(biprismFringe(at(-5))).toBeNull();
    expect(rayAtPlane(HITACHI.a, at(-5))).toBeGreaterThan(rayAtPlane(HITACHI.a, at(0)));
    expect(biprismIntensity(0, at(0))).toBe(0);
  });
  it("is bright in the middle, dark half a fringe out, and 2 on average", () => {
    const s = biprismFringe(HITACHI)!;
    expect(biprismIntensity(0, HITACHI)).toBeCloseTo(4, 9);
    expect(biprismIntensity(s / 2, HITACHI)).toBeCloseTo(0, 9);
    let sum = 0;
    for (let i = 0; i < 100; i++) sum += biprismIntensity((s * i) / 100, HITACHI);
    expect(sum / 100).toBeCloseTo(2, 6);
    expect(biprismIntensity(overlapWidth(HITACHI), HITACHI)).toBe(1);
  });
});
