import { describe, expect, it } from "vitest";
import { dopplerTemperature } from "@/lib/physics/thermodynamics/cold-frontier";
import {
  COOLING_LINES, DISH, DOUBLING_YEARS, HORIZON_TEMPERATURE, clockThreshold, cloudTemperature, dishContrast, dopplerLimitOf, entropyLeft, evenDish,
  evenOut, flaskRun, flightInFixedLight, flightInFollowingLight, logBackground, logGrowth, molassesCloud, patternThreshold, patternWavelength,
  recoilSpeed, recoilTemperature, settledSwing, startTemperatures, stepDish, stepMolasses, stopInLight, workLeft, yearsToHorizonTemperature,
} from "@/lib/physics/thermodynamics/dictionary-m8b-2";
import { createRng } from "@/lib/physics/thermodynamics/random";

describe("laser cooling", () => {
  it("has the published limits and kicks", () => {
    expect(dopplerLimitOf(COOLING_LINES.Rb) * 1e6).toBeCloseTo(145.57, 1);
    expect(dopplerLimitOf(COOLING_LINES.Na) * 1e6).toBeCloseTo(235, 0);
    expect(dopplerLimitOf(COOLING_LINES.Cs) * 1e6).toBeCloseTo(125.6, 1);
    expect(recoilSpeed(COOLING_LINES.Rb) * 1e3).toBeCloseTo(5.885, 2);
    expect(recoilTemperature(COOLING_LINES.Rb) * 1e9).toBeCloseTo(361.96, 0);
    expect(recoilTemperature(COOLING_LINES.Cs) * 1e9).toBeCloseTo(198.3, 0);
  });

  it("brings a cloud to the balance of friction and kicks", () => {
    const rng = createRng(7);
    const atoms = molassesCloud(rng, 400, 0.01, 1e-3);
    expect(cloudTemperature(atoms)).toBeGreaterThan(0.008);
    for (let i = 0; i < 3000; i++) stepMolasses(atoms, -0.5, true, 2e-6, rng);
    let sum = 0;
    for (let i = 0; i < 3000; i++) {
      stepMolasses(atoms, -0.5, true, 2e-6, rng);
      sum += cloudTemperature(atoms);
    }
    expect(sum / 3000 / dopplerTemperature(-0.5)!).toBeGreaterThan(0.94);
    expect(sum / 3000 / dopplerTemperature(-0.5)!).toBeLessThan(1.1);
  });

  it("heats above the line, and does nothing without light", () => {
    const rng = createRng(8);
    const atoms = molassesCloud(rng, 100, 0.01, 1e-3);
    const before = cloudTemperature(atoms);
    expect(stepMolasses(atoms, 0.5, false, 1e-3, rng)).toBe(0);
    expect(cloudTemperature(atoms)).toBe(before);
    for (let i = 0; i < 500; i++) stepMolasses(atoms, 0.5, true, 2e-6, rng);
    expect(cloudTemperature(atoms)).toBeGreaterThan(2 * before);
  });

  it("stops a beam only when the light follows", () => {
    const stop = stopInLight(COOLING_LINES.Rb, 1, 300);
    expect(stop.metres).toBeCloseTo(0.802, 2);
    expect(stop.photons).toBeCloseTo(50981, -1);
    const rest = flightInFollowingLight(COOLING_LINES.Rb, 1, 300, stop.seconds);
    expect(rest.x).toBeCloseTo(stop.metres, 9);
    expect(rest.v).toBe(0);
    const fixed = flightInFixedLight(COOLING_LINES.Rb, 1, 300, 1.5);
    const last = fixed[fixed.length - 1];
    expect(last.v).toBeCloseTo(279, 0);
    // Against the integral of v dv / a(v), with u = loss of speed over the linewidth speed w:
    const w = COOLING_LINES.Rb.linewidth * COOLING_LINES.Rb.wavelength;
    const lost = 300 - last.v;
    const a0 = recoilSpeed(COOLING_LINES.Rb) * Math.PI * COOLING_LINES.Rb.linewidth;
    const n = 4000;
    let x = 0;
    for (let i = 0; i < n; i++) {
      const d = ((i + 0.5) / n) * lost;
      x += ((300 - d) * (2 + 4 * (d / w) ** 2) * (lost / n)) / a0;
    }
    expect(x).toBeCloseTo(last.x, 2);
  });
});

describe("heat death", () => {
  it("keeps the energy, loses the work and gains the entropy", () => {
    const start = startTemperatures("half", 600);
    const end = evenOut(start, 5400);
    const sum = (l: number[]) => l.reduce((s, v) => s + v, 0);
    expect(sum(end)).toBeCloseTo(sum(start), 6);
    // Two equal groups: W = 3C (√T1 − √T2)².
    expect(workLeft(start)).toBeCloseTo(3000 * (Math.sqrt(600) - Math.sqrt(300)) ** 2, 4);
    expect(entropyLeft(start)).toBeCloseTo(3000 * Math.log(450 ** 2 / (600 * 300)), 6);
    expect(workLeft(end)).toBeLessThan(5);
    expect(entropyLeft(startTemperatures("one", 900))).toBeCloseTo(627.5, 0);
  });

  it("cools the sky to its horizon in about 1.2 million million years", () => {
    expect(HORIZON_TEMPERATURE).toBeCloseTo(2.198e-30, 32);
    expect(yearsToHorizonTemperature()).toBeCloseTo(1.213e12, -10);
    expect(DOUBLING_YEARS / 1e9).toBeCloseTo(12.15, 1);
    expect(logGrowth(0, true)).toBeCloseTo(0, 12);
    expect(logGrowth(0, false)).toBe(0);
    // Today's rate is the Hubble constant: 67.4 km/s per Mpc is 1/(14.5 billion years).
    expect(logGrowth(1e7, true) / 1e7).toBeCloseTo(1 / 14.508e9, 12);
    expect(10 ** logBackground(1e12, false)).toBeCloseTo(0.123, 2);
  });
});

describe("the Brusselator", () => {
  it("has its two thresholds", () => {
    expect(patternThreshold(4.5, 1, 8)).toBeCloseTo(6.713, 3);
    expect(patternWavelength(4.5, 1, 8)).toBeCloseTo(4.98, 2);
    expect(clockThreshold(1)).toBe(2);
    // The dish must not begin to swing: its supply stays far below 1 + A².
    expect(clockThreshold(DISH.a)).toBeGreaterThan(20);
  });

  it("stays even below the threshold, forms a pattern above it and loses it without supply", () => {
    const run = (b: number) => {
      const dish = evenDish(48, 30, b, createRng(5));
      for (let i = 0; i < 6000; i++) stepDish(dish, b, true);
      return dish;
    };
    expect(dishContrast(run(6))).toBeLessThan(0.001);
    const dish = run(8);
    expect(dishContrast(dish)).toBeGreaterThan(0.3);
    for (let i = 0; i < 1000; i++) stepDish(dish, 8, false);
    expect(dishContrast(dish)).toBeLessThan(0.01);
  });

  it("swings in the same loop from every start", () => {
    const peak = (x: number, y: number) => Math.max(...flaskRun({ x, y }, 2.6, 120).slice(-1000).map((s) => s.x));
    expect(peak(1.6, 2.2)).toBeCloseTo(peak(4, 1), 3);
    expect(peak(1.6, 2.2)).toBeCloseTo(settledSwing(2.6).high, 3);
    expect(settledSwing(1.5).period).toBeNull();
    // Just above the threshold the period is that of the linear swing, 2π/√(A²).
    expect(settledSwing(2.05).period!).toBeCloseTo(2 * Math.PI, 0);
    const rest = flaskRun({ x: 1.6, y: 2.2 }, 1.5, 80);
    expect(rest[rest.length - 1].x).toBeCloseTo(1, 3);
  });
});
