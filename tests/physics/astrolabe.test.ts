import { describe, expect, it } from "vitest";
import {
  OBLIQUITY,
  PLATE_EDGE,
  STARS,
  almucantar,
  altitudeOnPlate,
  eclipticCircle,
  eclipticPoint,
  horizontal,
  plateRadius,
  project,
  rayLanding,
  siderealAngle,
  sunOnDay,
  tiltedCircle,
  tiltedCirclePoints,
  unproject,
  verticalCircle,
  zenith,
  type PlateCircle,
  type PlatePoint,
} from "@/lib/physics/astrolabe";

const RAD = Math.PI / 180;
const offCircle = (p: PlatePoint, c: PlateCircle) => Math.hypot(p.x - c.x, p.y - c.y) - c.r;
const LATITUDES = [20, 35, 51.5, 65];

/** Declination and hour angle of a point given by altitude and azimuth. */
function fromHorizontal(alt: number, az: number, lat: number) {
  const [a, z, p] = [alt * RAD, az * RAD, lat * RAD];
  const sinDec = Math.sin(a) * Math.sin(p) + Math.cos(a) * Math.cos(p) * Math.cos(z);
  const h = Math.atan2(
    -Math.cos(a) * Math.sin(z),
    Math.sin(a) * Math.cos(p) - Math.cos(a) * Math.sin(p) * Math.cos(z),
  );
  return { dec: Math.asin(sinDec) / RAD, h: h / RAD };
}

describe("the projection", () => {
  it("puts the equator at 1 and the tropics at 0.656 and 1.523", () => {
    expect(plateRadius(0)).toBeCloseTo(1, 12);
    expect(plateRadius(OBLIQUITY)).toBeCloseTo(0.656, 3);
    expect(PLATE_EDGE).toBeCloseTo(1.523, 3);
    expect(plateRadius(OBLIQUITY) * PLATE_EDGE).toBeCloseTo(1, 12);
  });
  it("has noon at the top and west on the right", () => {
    expect(project(0, 0).y).toBeCloseTo(1, 12);
    expect(project(0, 90).x).toBeCloseTo(1, 12);
  });
  it("can be undone", () => {
    const back = unproject(project(-12, 77));
    expect(back.declination).toBeCloseTo(-12, 9);
    expect(back.hourAngle).toBeCloseTo(77, 9);
  });
});

describe("the plate", () => {
  it.each(LATITUDES)("has a horizon through the right four points at latitude %s°", (lat) => {
    const horizon = almucantar(lat, 0);
    // Due east and west on the equator; due north and south on the meridian.
    expect(offCircle(project(0, -90), horizon)).toBeCloseTo(0, 9);
    expect(offCircle(project(0, 90), horizon)).toBeCloseTo(0, 9);
    expect(offCircle(project(90 - lat, 180), horizon)).toBeCloseTo(0, 9);
    expect(offCircle(project(-(90 - lat), 0), horizon)).toBeCloseTo(0, 9);
  });
  it.each(LATITUDES)("projects circles of altitude and azimuth to circles at %s°", (lat) => {
    for (let az = 5; az < 360; az += 25) {
      for (const alt of [0, 10, 45, 80]) {
        const { dec, h } = fromHorizontal(alt, az, lat);
        expect(offCircle(project(dec, h), almucantar(lat, alt))).toBeCloseTo(0, 8);
      }
    }
    for (const angle of [30, 60, 90, 120, 150]) {
      const c = verticalCircle(lat, angle);
      expect(offCircle(zenith(lat), c)).toBeCloseTo(0, 9);
      // One whole vertical circle, on both sides of the zenith.
      const on = [10, 50].flatMap((alt) =>
        [angle, 180 - angle].flatMap((a) => [a, a + 180].map((az) => ({ alt, az }))),
      );
      const misses = on.map(({ alt, az }) => {
        const { dec, h } = fromHorizontal(alt, az, lat);
        return Math.abs(offCircle(project(dec, h), c));
      });
      // Each altitude meets the circle twice, at azimuths 180° apart.
      expect(misses.filter((m) => m < 1e-8).length).toBeGreaterThanOrEqual(4);
    }
  });
});

describe("the stars", () => {
  it("have the same altitude on the plate as by spherical trigonometry", () => {
    for (const star of STARS) {
      for (const lat of LATITUDES) {
        for (let lst = 0; lst < 360; lst += 15) {
          const h = lst - star.ra;
          expect(altitudeOnPlate(project(star.dec, h), lat), star.name).toBeCloseTo(
            horizontal(star.dec, h, lat).altitude,
            7,
          );
        }
      }
    }
  });
  it("fit on the plate", () => {
    for (const star of STARS) expect(plateRadius(star.dec)).toBeLessThan(PLATE_EDGE);
  });
  it("stand in the west when the hour angle is positive", () => {
    expect(horizontal(0, 90, 50).azimuth).toBeCloseTo(270, 9);
    expect(horizontal(0, -90, 50).azimuth).toBeCloseTo(90, 9);
  });
});

describe("the rete", () => {
  it("has a circular ecliptic that touches both tropics", () => {
    for (const lst of [0, 77, 210]) {
      const c = eclipticCircle(lst);
      for (let l = 0; l < 360; l += 15) {
        const { ra, dec } = eclipticPoint(l);
        expect(offCircle(project(dec, lst - ra), c)).toBeCloseTo(0, 9);
      }
      expect(Math.hypot(c.x, c.y) + c.r).toBeCloseTo(PLATE_EDGE, 9);
    }
  });
  it("puts the Sun where the almanac has it", () => {
    // 2025: equinoxes 20 March and 22 September, solstices 21 June and 21 December.
    expect(Math.abs(sunOnDay(79).dec)).toBeLessThan(0.3);
    expect(sunOnDay(172).dec).toBeCloseTo(OBLIQUITY, 1);
    expect(Math.abs(sunOnDay(265).dec)).toBeLessThan(0.3);
    expect(sunOnDay(355).dec).toBeCloseTo(-OBLIQUITY, 1);
  });
  it("has the Sun on the meridian at noon and in the west at 18 h", () => {
    const { ra } = sunOnDay(100);
    const hourAngle = (hours: number) => (((siderealAngle(ra, hours) - ra) % 360) + 360) % 360;
    expect(hourAngle(12)).toBeCloseTo(0, 9);
    expect(hourAngle(18)).toBeCloseTo(90, 9);
  });
});

describe("the projection from the side", () => {
  it("lands each ray where the plate has the declination", () => {
    for (const d of [-30, -23.4, 0, 23.4, 60, 90]) {
      expect(rayLanding(d)).toBeCloseTo(plateRadius(d), 12);
    }
  });
  it("keeps a tilted circle a circle", () => {
    for (const tilt of [0, 10, 23.4, 30]) {
      const c = tiltedCircle(tilt);
      for (const p of tiltedCirclePoints(tilt, 36)) {
        expect(offCircle(p, { x: c.centre, y: 0, r: c.r })).toBeCloseTo(0, 12);
      }
      expect(c.centre + c.r).toBeCloseTo(c.near, 12);
      expect(c.centre - c.r).toBeCloseTo(c.far, 12);
    }
  });
});
