import { describe, expect, it } from "vitest";
import {
  ATMOSPHERE,
  FREE_PATH,
  NITROGEN_DIAMETER,
  distanceBy,
  expectedPath,
  flatMeanFreePath,
  freePathRun,
  hitsBy,
  meanFreePath,
  measuredPaths,
  numberDensity,
  simpleViscosity,
  wrap,
} from "@/lib/physics/thermodynamics/mean-free-path";
import { SPECIES, characteristicSpeeds } from "@/lib/physics/thermodynamics/kinetic-pressure";

describe("mean free path formulas", () => {
  const n = numberDensity(ATMOSPHERE, 300);
  const path = meanFreePath(NITROGEN_DIAMETER, n);
  const nitrogen = SPECIES[2].mass;
  const { vMean } = characteristicSpeeds(300, nitrogen);

  it("gives the charter's numbers for nitrogen at 300 K and 1 atm", () => {
    expect(n / 1e25).toBeCloseTo(2.446, 3);
    expect(path * 1e9).toBeCloseTo(67.2, 1);
    expect((path / vMean) * 1e10).toBeCloseTo(1.41, 2);
  });

  it("gives a viscosity of the right size that does not depend on pressure", () => {
    const eta = (P: number) => {
      const density = numberDensity(P, 300);
      return simpleViscosity(density * nitrogen, vMean, meanFreePath(NITROGEN_DIAMETER, density));
    };
    expect(eta(ATMOSPHERE) * 1e6).toBeCloseTo(12.1, 1);
    expect(eta(ATMOSPHERE / 60) / eta(ATMOSPHERE)).toBeCloseTo(1, 12);
  });

  it("is a strip of width 2d in a plane", () => {
    expect(flatMeanFreePath(0.37, 0.09)).toBeCloseTo(1 / (Math.SQRT2 * 2 * 0.37 * 0.09), 12);
  });
});

describe("the run of discs", () => {
  it.each([
    [40, 0.25, 0.06],
    [90, 0.37, 0.05],
    [120, 0.37, 0.05],
    [45, 0.37, 0.05],
  ])("%i discs of %f nm: the measured path meets the formula", (count, d, tolerance) => {
    const run = freePathRun(count, d);
    const { all } = measuredPaths(run, FREE_PATH.duration);
    expect(Math.abs(all / expectedPath(count, d) - 1)).toBeLessThan(tolerance);
  });

  it("falls below the formula when the discs are crowded", () => {
    const run = freePathRun(120, 0.8);
    const ratio = measuredPaths(run, FREE_PATH.duration).all / expectedPath(120, 0.8);
    expect(ratio).toBeGreaterThan(0.84);
    expect(ratio).toBeLessThan(0.97);
  });

  it("never lets two discs overlap, and follows the corners", () => {
    const run = freePathRun(120, 0.8);
    const { width: W, height: H, rate } = FREE_PATH;
    for (let f = 0; f < run.frames.length; f += 40) {
      const p = run.frames[f];
      for (let i = 0; i < 120; i++)
        for (let j = 0; j < i; j++) {
          const dx = p[2 * i] - p[2 * j];
          const dy = p[2 * i + 1] - p[2 * j + 1];
          expect(Math.hypot(dx - W * Math.round(dx / W), dy - H * Math.round(dy / H))).toBeGreaterThan(0.7999);
        }
      const time = f / rate;
      const c = run.corners[hitsBy(run, time)];
      const since = distanceBy(run, time) - run.cornerDistance[hitsBy(run, time)];
      expect(Math.hypot(p[0] - c.x, p[1] - c.y)).toBeCloseTo(since, 3);
    }
  });

  it("wraps into the window", () => {
    expect(wrap(-1, 40)).toBe(39);
    expect(wrap(81, 40)).toBe(1);
  });
});
