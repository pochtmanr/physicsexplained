import { describe, expect, it } from "vitest";
import * as m from "@/lib/physics/thermodynamics/dictionary-m8b-1";

const { atoms, hertz } = m.LEVEL_TRAP;
const t = (nK: number) => (nK * 1e-9) / m.levelSpacing(hertz);
const sum = (row: number[]) => row.reduce((a, b) => a + b, 0);

describe("atoms on the levels of a trap", () => {
  it("adds up to all atoms, for both ways of counting", () => {
    for (const nK of [5, 30, 57, 100])
      for (const rule of ["bosons", "named"] as const)
        expect(sum(m.levelOccupation(rule, atoms, t(nK), 1000)) / atoms).toBeCloseTo(1, 4);
  });
  it("condenses near the critical temperature although kT is many spacings", () => {
    expect(m.levelSpacing(hertz) * 1e9).toBeCloseTo(4.8, 2);
    expect(m.trapCriticalTemperature(atoms, hertz) * 1e9).toBeCloseTo(56.9, 1);
    expect(m.levelOccupation("bosons", atoms, t(28), 1)[0] / atoms).toBeGreaterThan(0.8);
    expect(m.levelOccupation("bosons", atoms, t(80), 1)[0]).toBeLessThan(2);
    expect(m.levelOccupation("named", atoms, t(28), 1)[0]).toBeLessThan(10);
  });
});

describe("fringes", () => {
  it("have the size seen at MIT", () => {
    expect(m.fringeSpacing(46e-6, 0.04) * 1e6).toBeCloseTo(15.1, 1);
    expect(m.fringeSpacing(40e-6, 0.04) / m.fringeSpacing(80e-6, 0.04)).toBeCloseTo(2, 9);
  });
  it("go dark for condensates and stay flat for warm clouds", () => {
    const half = m.fringeSpacing(40e-6, 0.04) / 2;
    expect(m.fringeDensity(0, 40e-6, 0.04, Math.PI, 1)).toBeCloseTo(0, 9);
    expect(m.fringeDensity(half, 40e-6, 0.04, 0, 1)).toBeLessThan(0.05);
    expect(m.fringeDensity(0, 40e-6, 0.04, 2, 0)).toBeCloseTo(m.fringeDensity(0, 40e-6, 0.04, 0, 0), 12);
  });
});

describe("helium film", () => {
  it("falls at a steady speed and stops at the bath", () => {
    expect(m.levelSpeed(1.4, 0.005) * 3600 * 100).toBeCloseTo(1.08, 6);
    expect(m.filmSpeed(1.4)).toBeCloseTo(0.25, 9);
    const [a, b, c] = [0, 3600, 7200].map((s) => m.filmLevel(0.03, 1.4, 0.005, s));
    expect(a - b).toBeCloseTo(b - c, 12);
    expect(m.filmLevel(0.03, 1.4, 0.005, 1e5)).toBe(0);
  });
  it("needs the superfluid", () => {
    expect(m.superfluidShare(2)).toBeCloseTo(0.447, 9);
    expect(m.superfluidShare(2.02)).toBeCloseTo(0.413, 3);
    expect(m.superfluidShare(0)).toBe(1);
    expect(m.filmRate(2.2)).toBe(0);
  });
});

describe("critical speed", () => {
  it("is 58 m/s for helium and zero for free atoms", () => {
    expect(m.criticalSpeed("helium")).toBeCloseTo(57.8, 1);
    expect(m.excitableRange("helium", 57)).toBeNull();
    expect(m.excitableRange("helium", 65)![0]).toBeGreaterThan(1.7);
    expect(m.criticalSpeed("free")).toBe(0);
    expect(m.excitableRange("free", 5)).not.toBeNull();
    expect(m.excitationEnergy("helium", 1.95)).toBeCloseTo(8.644, 6);
    expect(m.excitationEnergy("free", 1)).toBeCloseTo(6.06, 2);
  });
});

describe("evaporation", () => {
  it("cools with every cut", () => {
    const one = m.afterCuts(4, 1);
    expect(one.atoms).toBeCloseTo(0.7619, 4);
    expect(one.temperature).toBeCloseTo(0.7435, 3);
    expect(m.afterCuts(4, 10).phaseSpace / one.phaseSpace ** 10).toBeCloseTo(1, 9);
    expect(m.gammaShare(3, m.trapEnergyQuantile(0.3))).toBeCloseTo(0.3, 9);
    let mean = 0;
    for (let x = 0.005; x < 60; x += 0.01) mean += x * m.trapEnergyShare(x) * 0.01;
    expect(mean).toBeCloseTo(3, 4);
  });
  it("reaches the condensate with enough collisions and stalls without", () => {
    expect(m.trapPhaseSpace(1e9, 500e-6)).toBeCloseTo(8e-7, 7);
    const good = m.evaporationPath(7, 1000);
    expect(good.condensed).toBe(true);
    const end = good.points[good.points.length - 1];
    expect(m.trapPhaseSpace(end.atoms, end.kelvin)).toBeCloseTo(1.2, 0);
    expect(m.evaporationPath(7, 200).condensed).toBe(false);
  });
  it("follows the slope without loss", () => {
    const { points } = m.evaporationPath(6, 1e12);
    const slope = Math.log(points[50].kelvin / points[0].kelvin) / Math.log(points[50].atoms / points[0].atoms);
    expect(slope).toBeCloseTo(6.5 / 3 - 1, 6);
  });
});
