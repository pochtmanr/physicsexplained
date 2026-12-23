import { describe, expect, it } from "vitest";
import {
  FIRST_YEAR,
  LAST_YEAR,
  MAP_STARS,
  OBLIQUITY_J2000,
  POLE_STARS,
  STAR_LINES,
  calendarYear,
  nearestPoleStar,
  poleDistance,
  poleOnMap,
  poleVector,
  starOnMap,
  starsAroundPole,
  type PoleStarId,
} from "@/lib/physics/pole-stars";

function closest(id: PoleStarId, from: number, to: number) {
  let best = { year: from, distance: Infinity };
  for (let year = from; year <= to; year += 5) {
    const distance = poleDistance(id, year);
    if (distance < best.distance) best = { year, distance };
  }
  return best;
}

describe("pole of the equator", () => {
  it("matches the ERFA reference value for eraLtpequ", () => {
    const [x, y, z] = poleVector(-2500);
    expect(x).toBeCloseTo(-0.35866525602373267, 12);
    expect(y).toBeCloseTo(-0.1996978910771128, 12);
    expect(z).toBeCloseTo(0.9118552442250819, 12);
  });

  it("points along the J2000 axis in 2000 and moves about 20″ a year across the sky", () => {
    const [x, y] = poleVector(2000);
    expect(Math.hypot(x, y)).toBeLessThan(1e-7);
    const [x1, y1] = poleVector(2001);
    expect((Math.hypot(x1, y1) * 648_000) / Math.PI).toBeCloseTo(20.04, 1);
  });

  it("goes once round the ecliptic pole in the range shown, anticlockwise as seen from the Earth", () => {
    let turned = 0;
    let last = poleOnMap(FIRST_YEAR);
    for (let year = FIRST_YEAR + 100; year <= LAST_YEAR; year += 100) {
      const p = poleOnMap(year);
      const step = Math.atan2(last.x * p.y - last.y * p.x, last.x * p.x + last.y * p.y);
      expect(step).toBeGreaterThan(0);
      turned += step;
      last = p;
    }
    expect(turned / (2 * Math.PI)).toBeGreaterThan(0.98);
    expect(turned / (2 * Math.PI)).toBeLessThan(1.03);
    const now = poleOnMap(2000);
    expect(now.x).toBeCloseTo(0, 4);
    expect(now.y).toBeCloseTo(OBLIQUITY_J2000, 4);
  });
});

describe("pole stars", () => {
  it("gives the closest approaches", () => {
    const thuban = closest("thuban", -4000, -1000);
    expect(thuban.distance).toBeCloseTo(0.1, 2);
    expect(Math.abs(thuban.year + 2795)).toBeLessThanOrEqual(20);
    const polaris = closest("polaris", 1500, 2700);
    expect(polaris.distance).toBeCloseTo(0.46, 2);
    expect(Math.abs(polaris.year - 2101)).toBeLessThanOrEqual(5);
    expect(closest("errai", 3000, 5000).distance).toBeCloseTo(1.85, 1);
    expect(closest("alderamin", 6000, 9000).distance).toBeCloseTo(1.92, 1);
    const vega = closest("vega", 12_000, LAST_YEAR);
    expect(vega.distance).toBeCloseTo(5.7, 1);
    expect(Math.abs(vega.year - 13_595)).toBeLessThanOrEqual(30);
  });

  it("names the nearest one", () => {
    expect(nearestPoleStar(-2700).id).toBe("thuban");
    expect(nearestPoleStar(2026).id).toBe("polaris");
    expect(nearestPoleStar(2026).distance).toBeCloseTo(0.63, 2);
    expect(nearestPoleStar(13_600).id).toBe("vega");
    expect(nearestPoleStar(2026, ["thuban", "vega"]).id).toBe("thuban");
  });

  it("has every star the lines and the names need", () => {
    const hips = new Set(MAP_STARS.map((s) => s[0]));
    expect(hips.size).toBe(MAP_STARS.length);
    for (const hip of [...STAR_LINES.flat(), ...POLE_STARS.map((s) => s.hip)]) expect(hips.has(hip), `${hip}`).toBe(true);
  });
});

describe("the sky around the pole", () => {
  it("keeps distances and agrees with the map about directions", () => {
    const polaris = starsAroundPole(1000, 12).find((s) => s.hip === 11767)!;
    expect(polaris.radius).toBeCloseTo(poleDistance("polaris", 1000), 8);
    // Same offset from the pole on the flat map, turned so that "up" is outwards.
    const p = poleOnMap(1000);
    const s = starOnMap(11767, 1000);
    const angle = Math.atan2(p.x * (s.y - p.y) - p.y * (s.x - p.x), p.x * (s.x - p.x) + p.y * (s.y - p.y));
    expect(Math.abs(angle - polaris.angle)).toBeLessThan(0.05);
  });
});

describe("calendarYear", () => {
  it("has no year 0", () => {
    expect(calendarYear(-2796)).toEqual({ era: "bc", year: 2800 });
    expect(calendarYear(0)).toEqual({ era: "bc", year: 1 });
    expect(calendarYear(2026, 1)).toEqual({ era: "ad", year: 2026 });
  });
});
