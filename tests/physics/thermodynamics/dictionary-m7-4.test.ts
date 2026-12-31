import { describe, expect, it } from "vitest";
import { onsagerMagnetization } from "@/lib/physics/thermodynamics/ising";
import {
  FIELD_SWEEP, METALS, STERN_GERLACH, TINY, beamAtoms, beamDeflection, createFieldRun, domainMagnetization, landing, piError, piEstimate, piRun,
  spinDraws, sweptField, thermalDeflection, tinyClasses, tinyEnergy, tinyMagnetization, tinyThermal, traceSplitting, upChance, type Metal,
} from "@/lib/physics/thermodynamics/dictionary-m7-4";

describe("4 × 4 Ising lattice", () => {
  it("counts every state, with the known numbers per energy", () => {
    const all = tinyClasses();
    expect(all.reduce((n, c) => n + c.states, 0)).toBe(TINY.states);
    const states = Object.fromEntries(all.map((c) => [c.energy, c.states]));
    expect(states).toEqual({
      "-32": 2, "-24": 32, "-20": 64, "-16": 424, "-12": 1728, "-8": 6688, "-4": 13568, "0": 20524,
      "4": 13568, "8": 6688, "12": 1728, "16": 424, "20": 64, "24": 32, "32": 2,
    });
  });
  it("knows single patterns", () => {
    expect(tinyEnergy(0xffff)).toBe(-32);
    expect(tinyEnergy(0b0101101001011010)).toBe(32);
    expect(tinyEnergy(0xffff ^ 1)).toBe(-24);
    expect(tinyMagnetization(0xffff ^ 1)).toBe(0.875);
  });
  it("weighs them by Boltzmann's factor", () => {
    expect(tinyThermal(0.2).order).toBeCloseTo(1, 6);
    const hot = tinyThermal(1e6);
    expect(hot.energy).toBeCloseTo(0, 3);
    for (const T of [1, 2, 3, 5]) expect(tinyThermal(T).chances.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
    expect(tinyThermal(2).order).toBeGreaterThan(onsagerMagnetization(2) - 0.05);
  });
});

describe("metals", () => {
  it("fall from one to zero at the Curie temperature", () => {
    for (const metal of Object.keys(METALS) as Metal[]) {
      expect(domainMagnetization(metal, 0)).toBe(1);
      expect(domainMagnetization(metal, METALS[metal].curie)).toBe(0);
    }
  });
});

describe("swept field", () => {
  it("is a triangle", () => {
    const { period, peak } = FIELD_SWEEP;
    expect([0, 0.25, 0.5, 0.75, 1, 1.25].map((f) => sweptField(f * period))).toEqual([0, peak, 0, -peak, 0, peak]);
  });
  it("leaves a memory below the critical temperature and none above", () => {
    const at = (T: number) => {
      const run = createFieldRun(7);
      run.advance(1e9, T);
      expect(run.isDone()).toBe(true);
      expect(run.state.magnetization).toBe(run.state.spins.reduce((a, b) => a + b, 0));
      return run;
    };
    const cold = at(1.5);
    expect(cold.remanence!).toBeCloseTo(onsagerMagnetization(1.5), 1);
    expect(cold.coercive!).toBeGreaterThan(0.1);
    const hot = at(3.5);
    expect(hot.remanence!).toBeLessThan(0.2);
    expect(hot.coercive!).toBeLessThan(0.1);
  });
});

describe("Stern and Gerlach", () => {
  it("splits the beam by about 0.2 mm in their magnet", () => {
    expect(traceSplitting(1000) * 1e3).toBeCloseTo(0.19, 2);
    const v = Math.sqrt((2 * 1.380649e-23 * STERN_GERLACH.kelvin) / STERN_GERLACH.mass);
    expect(beamDeflection(1000, v)).toBeCloseTo(thermalDeflection(1000), 12);
  });
  it("sends half the atoms each way, and arrows everywhere between", () => {
    const atoms = beamAtoms(20000, 5);
    const spin = atoms.map((a) => landing(a, 1000, "spin")).sort((a, b) => a - b);
    expect((spin[15000] - spin[5000]) * 1e3).toBeCloseTo(0.19, 1);
    const middle = (rule: "spin" | "arrows") => atoms.filter((a) => Math.abs(landing(a, 1000, rule)) < 2e-5).length / atoms.length;
    expect(middle("spin")).toBeLessThan(0.05);
    expect(middle("arrows")).toBeGreaterThan(0.2);
  });
  it("gives cos² of half the angle", () => {
    expect([0, 60, 90, 120, 180].map((a) => Math.round(1000 * upChance(a)))).toEqual([1000, 750, 500, 250, 0]);
    const draws = spinDraws(4000, 3);
    expect(draws.filter((d) => d < upChance(60)).length / 4000).toBeCloseTo(0.75, 1);
  });
});

describe("π from points", () => {
  it("closes in as one over the square root", () => {
    expect(piError(100)).toBeCloseTo(0.164, 3);
    expect(piError(10000)).toBeCloseTo(0.0164, 4);
    const misses = Array.from({ length: 200 }, (_, s) => piEstimate(piRun(s + 1, 1000), 1000) - Math.PI);
    const rms = Math.sqrt(misses.reduce((a, b) => a + b * b, 0) / misses.length);
    expect(rms / piError(1000)).toBeGreaterThan(0.85);
    expect(rms / piError(1000)).toBeLessThan(1.15);
  });
});
