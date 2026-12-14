import { describe, expect, it } from "vitest";
import {
  EARTH_YEAR_DAYS,
  PLANET_ORBITS,
  earthCentred,
  epicycleState,
  lineOfSight,
  loopDays,
  outerPlanetModel,
  planetModel,
  retrogradeDays,
  retrogradeIntervals,
  stationaryAnomaly,
  sunCentred,
  type EpicyclePlanet,
} from "@/lib/physics/epicycle";
import { epicycle as article } from "@/lib/content/term-articles/epicycle";

const PLANETS = Object.keys(PLANET_ORBITS) as EpicyclePlanet[];
const ORIGIN = { x: 0, y: 0 };
/** Change of sky direction over a short time, by finite difference. */
const skyTurn = (p: EpicyclePlanet, day: number) => {
  const a = epicycleState(planetModel(p), day - 0.01).planet;
  const b = epicycleState(planetModel(p), day + 0.01).planet;
  return a.x * b.y - a.y * b.x;
};

describe("deferent and epicycle", () => {
  it("moves backwards when the planet is nearest, forwards when it is farthest", () => {
    for (const p of PLANETS) {
      const model = planetModel(p);
      const near = epicycleState(model, loopDays(model) / 2);
      const far = epicycleState(model, 0);
      expect(near.distance).toBeCloseTo(1 - model.ratio, 9);
      expect(far.distance).toBeCloseTo(1 + model.ratio, 9);
      expect(near.retrograde).toBe(true);
      expect(far.retrograde).toBe(false);
      expect(skyTurn(p, loopDays(model) / 2)).toBeLessThan(0);
      expect(skyTurn(p, 0)).toBeGreaterThan(0);
    }
  });

  it("gives the retrograde flag and intervals of the actual motion", () => {
    for (const p of PLANETS) {
      const model = planetModel(p);
      const end = 2.5 * loopDays(model);
      const intervals = retrogradeIntervals(model, end);
      for (let i = 1; i < 400; i++) {
        const day = (i / 400) * end;
        const back = skyTurn(p, day) < 0;
        expect(epicycleState(model, day).retrograde).toBe(back);
        expect(intervals.some((s) => day > s.from && day < s.to)).toBe(back);
      }
    }
  });

  it("matches the observed rhythm of the planets", () => {
    // The modern columns of the dictionary table, in the same order.
    article.table.rows.forEach((row, i) => {
      const model = planetModel(PLANETS[i]);
      expect((row[0] as { en: string }).en.toLowerCase()).toBe(PLANETS[i]);
      expect((60 * model.ratio).toFixed(1)).toBe(row[2]);
      expect(loopDays(model).toFixed(0)).toBe(row[3]);
      expect(retrogradeDays(model).toFixed(0)).toBe(row[4]);
      // Ptolemy's own value is within a part of the modern one.
      expect(Math.abs(Number(row[1]) - 60 * model.ratio)).toBeLessThan(1);
    });
    expect(article.table.rows).toHaveLength(PLANETS.length);
  });

  it("has no backward motion when the epicycle is too small (Apollonius)", () => {
    const mars = planetModel("mars");
    const limit = 1 / (1 + mars.loopsPerTrip);
    expect(limit).toBeCloseTo(0.5317, 4);
    expect(stationaryAnomaly({ ...mars, ratio: limit - 0.001 })).toBeNull();
    expect(retrogradeDays({ ...mars, ratio: limit - 0.001 })).toBe(0);
    expect(retrogradeIntervals({ ...mars, ratio: 0.5 }, 5000)).toEqual([]);
    expect(retrogradeDays({ ...mars, ratio: limit + 0.001 })).toBeGreaterThan(0);
  });
});

describe("Earth-centred and Sun-centred models", () => {
  it("give the same line of sight and distance at every moment", () => {
    for (const a of [1.2, 1.5237, 2.7, 5.2029, 9.5367]) {
      for (let day = -4000; day <= 4000; day += 37) {
        const sun = sunCentred(a, day);
        const earth = earthCentred(a, day);
        expect(earth.planet.x).toBeCloseTo(sun.planet.x - sun.earth.x, 8);
        expect(earth.planet.y).toBeCloseTo(sun.planet.y - sun.earth.y, 8);
        const diff = lineOfSight(sun.earth, sun.planet) - lineOfSight(ORIGIN, earth.planet);
        expect(Math.cos(diff)).toBeCloseTo(1, 12);
      }
    }
  });

  it("keep the epicycle's arm parallel to the direction of the Sun", () => {
    for (const day of [-300, 0, 12, 480]) {
      const { centre, planet, sun } = earthCentred(5.2029, day);
      expect(planet.x - centre.x).toBeCloseTo(sun.x, 9);
      expect(planet.y - centre.y).toBeCloseTo(sun.y, 9);
      expect(Math.hypot(sun.x, sun.y)).toBeCloseTo(1, 12);
    }
  });

  it("agree with the planets' real periods through Kepler's third law", () => {
    for (const p of ["mars", "jupiter", "saturn"] as const) {
      const { a, days } = PLANET_ORBITS[p];
      expect(outerPlanetModel(a).deferentDays / days).toBeCloseTo(1, 2);
    }
    expect(outerPlanetModel(1.5237).deferentDays / EARTH_YEAR_DAYS).toBeCloseTo(1.88, 2);
  });
});
