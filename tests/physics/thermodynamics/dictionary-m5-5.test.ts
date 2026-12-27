import { describe, expect, it } from "vitest";
import { BOLTZMANN_CONSTANT } from "@/lib/physics/constants";
import {
  COIN_WALK, DIFFUSION, GRAIN_DENSITY, POLYA_3D, PUSH, TANK, atHome, bell, clearShare, clearShareByFick, cloudAt, coinWalks,
  crossings, diffusionTime, einsteinD, evenDiameter, evenDistance, readCloud, readableTime, reflect, returnChance, returnedWithin,
  sinkSpeed, sphereMobility, tankConcentration, tankRun, unitKicks, walkShares, walkStatistics, wanderDistance,
} from "@/lib/physics/thermodynamics/dictionary-m5-5";

describe("wandering against sinking", () => {
  it("gives the charter's grain", () => {
    expect(wanderDistance(1e-6, 30) * 1e6).toBeCloseTo(5.08, 2);
    expect(sinkSpeed(1e-6, GRAIN_DENSITY.quartz) * 1e6).toBeCloseTo(0.9, 2);
  });
  it("finds the size at which both are equal", () => {
    for (const rho of Object.values(GRAIN_DENSITY)) {
      for (const t of [1, 3600]) {
        const d = evenDiameter(rho, t);
        expect(sinkSpeed(d, rho) * t / wanderDistance(d, t)).toBeCloseTo(1, 10);
      }
    }
    expect(evenDiameter(GRAIN_DENSITY.quartz, 1) * 1e6).toBeCloseTo(1.01, 2);
  });
});

describe("coin walkers", () => {
  it("move one step at a time and spread as the root of the steps", () => {
    const walks = coinWalks(1000, 0);
    for (const w of walks.slice(0, 20)) for (let i = 1; i <= COIN_WALK.steps; i++) expect(Math.abs(w[i] - w[i - 1])).toBe(1);
    for (const n of [100, 400]) {
      const { mean, rms } = walkStatistics(walks, n);
      expect(Math.abs(mean) / Math.sqrt(n)).toBeLessThan(0.1);
      expect(rms / Math.sqrt(n)).toBeGreaterThan(0.93);
      expect(rms / Math.sqrt(n)).toBeLessThan(1.07);
    }
    expect([...walkShares(walks, 400).values()].reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
    expect(bell(0, 20) * 4).toBeCloseTo(0.0798, 4);
  });
});

describe("the way home", () => {
  it("starts with the chances counted by hand", () => {
    expect([1, 2, 3].map((d) => returnChance(d as 1 | 2 | 3, 2))).toEqual([1 / 2, 1 / 4, expect.closeTo(1 / 6, 12)]);
    // Cubic lattice, four steps: 90 of 6⁴ walks end at the start.
    expect(atHome(3, 2)[2]).toBeCloseTo(90 / 1296, 12);
  });
  it("on a line equals one minus the chance to stand at home", () => {
    const u = atHome(1, 200);
    returnedWithin(1, 200).forEach((f, n) => n > 0 && expect(f).toBeCloseTo(1 - u[n], 10));
  });
  it("approaches Pólya's constant in space and keeps climbing in the plane", () => {
    const [plane, space] = [returnChance(2, 10_000), returnChance(3, 10_000)];
    expect(space).toBeLessThan(POLYA_3D);
    // The part still missing falls as the root of the steps.
    const tail = 2 * (1 - POLYA_3D) ** 2 * (3 / (2 * Math.PI)) ** 1.5 / Math.sqrt(10_000);
    expect(space + tail * 1).toBeCloseTo(POLYA_3D, 3);
    expect(plane).toBeGreaterThan(0.7);
    expect(plane).toBeLessThan(0.8);
  });
});

describe("the tank", () => {
  it("keeps the grains inside and follows Fick", () => {
    expect([reflect(-0.2), reflect(1.3), reflect(2.4)].map((x) => +x.toFixed(6))).toEqual([0.2, 0.7, 0.4]);
    const run = tankRun(DIFFUSION.sugar, 1600);
    for (const t of [60, 200, 600]) {
      const share = clearShare(run, 1600, t / TANK.every);
      expect(Math.abs(share - clearShareByFick(DIFFUSION.sugar, t))).toBeLessThan(0.035);
    }
    const whole = crossings(run, 1600, 300, 300);
    expect((whole.over - whole.back) / 1600).toBeCloseTo(clearShare(run, 1600, 300), 10);
  });
  it("solves Fick's equation", () => {
    const D = DIFFUSION.sugar;
    // Early on the tank is endless: share across = √(Dt/π)/half length.
    expect(clearShareByFick(D, 20)).toBeCloseTo(Math.sqrt((D * 20) / Math.PI) / 5e-4, 4);
    const [x, t, h, k] = [0.4, 150, 1e-3, 0.1];
    const c = (xx: number, tt: number) => tankConcentration(xx, D, tt);
    const rate = (c(x, t + k) - c(x, t - k)) / (2 * k);
    const bend = (c(x + h, t) - 2 * c(x, t) + c(x - h, t)) / (h * TANK.length) ** 2;
    expect(rate / (D * bend)).toBeCloseTo(1, 3);
    expect(c(0.5, 30)).toBeCloseTo(0.5, 10);
  });
});

describe("the clock of diffusion", () => {
  it("says days for a cup and weeks for a room", () => {
    expect(readableTime(diffusionTime(0.05, DIFFUSION.sugar))).toEqual({ n: 28, unit: "day" });
    expect(readableTime(diffusionTime(5, DIFFUSION.oxygenAir))).toEqual({ n: 6.9, unit: "day" });
    expect(readableTime(60)).toEqual({ n: 1, unit: "min" });
    expect(readableTime(4e-8)).toEqual({ n: 0.04, unit: "µs" });
  });
  it("finds where a current draws level", () => {
    const L = evenDistance(DIFFUSION.oxygenWater, 1e-3);
    expect(diffusionTime(L, DIFFUSION.oxygenWater)).toBeCloseTo(L / 1e-3, 12);
  });
});

describe("the pushed cloud", () => {
  it("gives back kT from its drift and its spread", () => {
    const [T, F] = [293, 2e-15];
    const mu = sphereMobility(1e-3, PUSH.radius);
    const D = einsteinD(mu, T);
    expect(D * 1e13).toBeCloseTo(4.29, 2);
    const cloud = readCloud(cloudAt(unitKicks(), 60, mu, F, D), 60);
    expect(cloud.mean * 1e6).toBeGreaterThan(12);
    expect(cloud.mean * 1e6).toBeLessThan(13.5);
    const ratio = cloud.D / (cloud.mean / 60 / F) / (BOLTZMANN_CONSTANT * T);
    expect(ratio).toBeGreaterThan(0.88);
    expect(ratio).toBeLessThan(1.12);
  });
});
