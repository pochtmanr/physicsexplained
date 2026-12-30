import { describe, expect, it } from "vitest";
import {
  FERMI_STEP, JOHNSON_READINGS, KICKS, TRAP, WESTGREN, bestSlope, bosonShare, bosonSpread, fermiLevels, filledShare, jitterCurve,
  johnsonPoints, kickNoise, kickedGrains, lineMiss, meanPhotons, meanSquareAt, misplacedShare, photonRatio, poisson, releaseCurve,
  restingGrain, settledTemperature, stepWidth, tableMoments, trapLaw, trapNoise, trapState,
} from "@/lib/physics/thermodynamics/dictionary-m6-3";

describe("Westgren's counts", () => {
  it("have the printed mean and mean square deviation", () => {
    const { count, mean, variance } = tableMoments(WESTGREN.totals);
    expect(count).toBe(1583);
    expect(mean).toBeCloseTo(WESTGREN.mean, 2);
    expect(variance).toBeCloseTo(1.514, 3);
    expect(WESTGREN.sample).toHaveLength(73);
  });
  it("follow the Poisson law printed beside them", () => {
    expect(1583 * poisson(0, 1.428)).toBeCloseTo(380, -0.5);
    expect(Math.abs(1583 * poisson(1, 1.428) - 542)).toBeLessThan(1);
    expect(Math.abs(1583 * poisson(3, 1.428) - 184)).toBeLessThan(1);
    expect(misplacedShare(WESTGREN.totals, 1.428)).toBeLessThan(0.03);
    expect(misplacedShare(WESTGREN.totals, 3)).toBeGreaterThan(0.3);
  });
});

describe("kicks and drag", () => {
  const noise = kickNoise();
  it("settle where the two balance", () => {
    for (const [g, s] of [[1, 1], [2, 1], [1, 3], [3, 3]]) {
      const { meanSquare } = kickedGrains(noise, g, s);
      const late = meanSquare.slice(60).reduce((a, b) => a + b, 0) / (meanSquare.length - 60);
      expect(Math.abs(late / (s / g) - 1)).toBeLessThan(0.06);
      expect(meanSquareAt(50, g, s)).toBeCloseTo(s / g, 6);
    }
    expect(settledTemperature(2, 1)).toBe(150);
  });
  it("without kicks stop, without drag heat up for ever", () => {
    expect(kickedGrains(noise, 1, 0).meanSquare.at(-1)).toBeLessThan(1e-9);
    const free = kickedGrains(noise, 0, 1).meanSquare.at(-1)!;
    expect(meanSquareAt(KICKS.duration, 0, 1)).toBe(28);
    expect(Math.abs(free / 28 - 1)).toBeLessThan(0.15);
    expect(settledTemperature(0, 1)).toBeNull();
  });
});

describe("the trapped grain", () => {
  it("has the textbook spread and fading time", () => {
    const s = trapState(2, 1, 293);
    expect(s.rms * 1e9).toBeCloseTo(44.97, 1);
    expect(s.fade * 1e3).toBeCloseTo(4.71, 2);
    expect(TRAP.push / s.stiffness).toBeCloseTo(100e-9, 12);
  });
  it("gives the same curve when watched and when released", () => {
    const noise = trapNoise();
    for (const [k, eta, T] of [[2, 1, 293], [6, 0.5, 275], [1, 1, 370]]) {
      const s = trapState(k, eta, T);
      const jitter = jitterCurve(restingGrain(noise.rest, s), T);
      const release = releaseCurve(noise.released, s);
      for (let p = 0; p < TRAP.points; p++) {
        const law = trapLaw(p * TRAP.every * TRAP.dt, s) * s.stiffness;
        expect(Math.abs(jitter[p] * s.stiffness - law)).toBeLessThan(0.1);
        expect(Math.abs(release[p] * s.stiffness - law)).toBeLessThan(0.08);
      }
    }
  });
});

describe("Johnson's readings", () => {
  it("lie on straight lines through the origin", () => {
    const r = johnsonPoints("resistance");
    const t = johnsonPoints("temperature");
    expect(r).toHaveLength(17);
    expect(t).toHaveLength(12);
    // Johnson's drawn line passes through 0.5 MΩ and 4.8 × 10⁻¹² V².
    expect(Math.abs(bestSlope(r) - 9.6)).toBeLessThan(0.3);
    for (const s of [0.99, 1.01]) expect(lineMiss(r, s * bestSlope(r))).toBeGreaterThan(lineMiss(r, bestSlope(r)));
    expect(lineMiss(r, bestSlope(r))).toBeLessThan(0.05);
    expect(lineMiss(t, bestSlope(t))).toBeLessThan(0.05);
    expect(lineMiss(t, 0.05)).toBeGreaterThan(0.25);
    expect(Object.keys(JOHNSON_READINGS.resistance)).toHaveLength(6);
  });
});

describe("photons in one wave", () => {
  it("follow Bose–Einstein", () => {
    // Middle of the visible range at the Sun's surface, and the cosmic background at 160 GHz.
    expect(photonRatio(500e-9, 5772)).toBeCloseTo(4.985, 2);
    expect(meanPhotons(500e-9, 5772)).toBeCloseTo(0.00689, 4);
    expect(meanPhotons(299792458 / 160.2e9, 2.725)).toBeCloseTo(0.063, 3);
    const mean = 2.5;
    const sum = (f: (n: number) => number) => Array.from({ length: 400 }, (_, n) => f(n) * bosonShare(n, mean)).reduce((a, b) => a + b, 0);
    expect(sum(() => 1)).toBeCloseTo(1, 9);
    expect(sum((n) => n)).toBeCloseTo(mean, 9);
    expect(Math.sqrt(sum((n) => (n - mean) ** 2))).toBeCloseTo(bosonSpread(mean), 9);
  });
});

describe("the Fermi step", () => {
  it("has the known values", () => {
    expect(filledShare(0, 300)).toBe(0.5);
    expect(filledShare(0.1, 300)).toBeCloseTo(0.0205, 4);
    expect(filledShare(-0.1, 300) + filledShare(0.1, 300)).toBeCloseTo(1, 12);
    expect(filledShare(0.56, 300)).toBeCloseTo(3.9e-10, 11);
    expect(filledShare(0.01, 0)).toBe(0);
    expect(stepWidth(300)).toBeCloseTo(0.1136, 4);
    expect(filledShare(stepWidth(300) / 2, 300)).toBeCloseTo(0.1, 12);
  });
  it("fills the drawn states in the right proportion", () => {
    const levels = fermiLevels();
    expect(levels).toHaveLength(41);
    const total = levels.reduce((a, l) => a + l.draws.filter((d) => d < filledShare(l.eV, 1000)).length, 0);
    expect(Math.abs(total / (41 * FERMI_STEP.states) - 0.5)).toBeLessThan(0.03);
  });
});
