/**
 * The planispheric astrolabe: a stereographic projection of the sky from the
 * south celestial pole onto the plane of the equator.
 *
 * Convention, used everywhere here. Lengths are in units of the projected
 * equator's radius. The north celestial pole is the origin. +y points to the
 * southern half of the meridian (noon is at the top of the instrument) and +x
 * to the west, so east is on the left and the sky turns clockwise. This is the
 * sky as drawn on a globe and seen from outside. Angles are in degrees; hour
 * angles are positive to the west.
 */

const RAD = Math.PI / 180;
const sin = (d: number) => Math.sin(d * RAD);
const cos = (d: number) => Math.cos(d * RAD);
const tan = (d: number) => Math.tan(d * RAD);
const wrap360 = (d: number) => ((d % 360) + 360) % 360;

/** Obliquity of the ecliptic at J2000, degrees. */
export const OBLIQUITY = 23.4393;

export interface PlatePoint {
  x: number;
  y: number;
}

export interface PlateCircle extends PlatePoint {
  r: number;
}

/** Distance from the pole at which a declination lands. */
export function plateRadius(declination: number): number {
  return tan((90 - declination) / 2);
}

/** The plate ends at the Tropic of Capricorn. */
export const PLATE_EDGE = plateRadius(-OBLIQUITY);

/** Project a point of the sky. */
export function project(declination: number, hourAngle: number): PlatePoint {
  const r = plateRadius(declination);
  return { x: r * sin(hourAngle), y: r * cos(hourAngle) };
}

/** The point of the sky that lands at (x, y). */
export function unproject({ x, y }: PlatePoint): { declination: number; hourAngle: number } {
  return {
    declination: 90 - (2 * Math.atan(Math.hypot(x, y))) / RAD,
    hourAngle: Math.atan2(x, y) / RAD,
  };
}

/** The circle of equal altitude (almucantar). Altitude 0 is the horizon. Needs altitude > -latitude. */
export function almucantar(latitude: number, altitude: number): PlateCircle {
  const d = sin(latitude) + sin(altitude);
  return { x: 0, y: cos(latitude) / d, r: cos(altitude) / d };
}

/** Where the zenith lands. */
export function zenith(latitude: number): PlatePoint {
  return { x: 0, y: plateRadius(latitude) };
}

/**
 * The vertical circle that leaves the meridian at `angle` degrees (0 < angle
 * < 180) in the zenith. 90 is the one through east and west.
 */
export function verticalCircle(latitude: number, angle: number): PlateCircle {
  const d = 1 / cos(latitude);
  return { x: d / tan(angle), y: -tan(latitude), r: d / sin(angle) };
}

/** Altitude read off the plate: which almucantar passes through this point. */
export function altitudeOnPlate({ x, y }: PlatePoint, latitude: number): number {
  const q = x * x + y * y;
  const s = (2 * y * cos(latitude) + sin(latitude) * (1 - q)) / (1 + q);
  return Math.asin(Math.min(1, Math.max(-1, s))) / RAD;
}

/** Altitude and azimuth (from north through east) by spherical trigonometry. */
export function horizontal(
  declination: number,
  hourAngle: number,
  latitude: number,
): { altitude: number; azimuth: number } {
  const s =
    sin(latitude) * sin(declination) + cos(latitude) * cos(declination) * cos(hourAngle);
  const azimuth =
    Math.atan2(
      -cos(declination) * sin(hourAngle),
      sin(declination) * cos(latitude) - cos(declination) * cos(hourAngle) * sin(latitude),
    ) / RAD;
  return { altitude: Math.asin(Math.min(1, Math.max(-1, s))) / RAD, azimuth: wrap360(azimuth) };
}

/** Equatorial position of a point of the ecliptic. */
export function eclipticPoint(longitude: number): { ra: number; dec: number } {
  return {
    ra: wrap360(
      Math.atan2(cos(OBLIQUITY) * sin(longitude), cos(longitude)) / RAD,
    ),
    dec: Math.asin(sin(OBLIQUITY) * sin(longitude)) / RAD,
  };
}

/** The ecliptic ring of the rete when the local sidereal time is `lst` degrees. */
export function eclipticCircle(lst: number): PlateCircle {
  // The centre is offset towards right ascension 18 h.
  const h = lst - 270;
  return { x: tan(OBLIQUITY) * sin(h), y: tan(OBLIQUITY) * cos(h), r: 1 / cos(OBLIQUITY) };
}

/**
 * The Sun at noon on a day of the year (1 = 1 January), from the low-precision
 * series of the Astronomical Almanac, for 2025. Good to a few hundredths of a
 * degree for that year and to about a degree for any other.
 */
export function sunOnDay(day: number): { longitude: number; ra: number; dec: number } {
  const n = 9131 + day; // days since J2000.0
  const g = 357.528 + 0.9856003 * n;
  const longitude = wrap360(280.46 + 0.9856474 * n + 1.915 * sin(g) + 0.02 * sin(2 * g));
  return { longitude, ...eclipticPoint(longitude) };
}

/** Local sidereal time in degrees at an apparent solar time in hours. */
export function siderealAngle(sunRa: number, solarHours: number): number {
  return wrap360(sunRa + (solarHours - 12) * 15);
}

export interface AstrolabeStar {
  name: string;
  /** J2000 right ascension and declination, degrees. */
  ra: number;
  dec: number;
}

/** Twelve bright stars inside the Tropic of Capricorn. Names are not translated here. */
export const STARS = [
  { name: "Alpheratz", ra: 2.097, dec: 29.09 },
  { name: "Aldebaran", ra: 68.98, dec: 16.509 },
  { name: "Rigel", ra: 78.634, dec: -8.202 },
  { name: "Capella", ra: 79.172, dec: 45.998 },
  { name: "Betelgeuse", ra: 88.793, dec: 7.407 },
  { name: "Sirius", ra: 101.287, dec: -16.716 },
  { name: "Regulus", ra: 152.093, dec: 11.967 },
  { name: "Spica", ra: 201.298, dec: -11.161 },
  { name: "Arcturus", ra: 213.915, dec: 19.182 },
  { name: "Vega", ra: 279.235, dec: 38.784 },
  { name: "Altair", ra: 297.696, dec: 8.868 },
  { name: "Deneb", ra: 310.358, dec: 45.28 },
] as const satisfies readonly AstrolabeStar[];

export type StarName = (typeof STARS)[number]["name"];

// ---- The projection seen from the side ----

/** Where the ray from the south pole through the limb point at this declination crosses the plane. */
export function rayLanding(declination: number): number {
  // Line from (0, -1) through (cos d, sin d), at y = 0.
  return cos(declination) / (1 + sin(declination));
}

/** The projection of a great circle tilted by `tilt` degrees to the equator. */
export function tiltedCircle(tilt: number): { centre: number; r: number; near: number; far: number } {
  return {
    centre: -tan(tilt),
    r: 1 / cos(tilt),
    near: plateRadius(tilt),
    far: -plateRadius(-tilt),
  };
}

/**
 * Points of that great circle, projected one by one. x lies in the plane of
 * the side view, positive towards the raised side.
 */
export function tiltedCirclePoints(tilt: number, count: number): PlatePoint[] {
  return Array.from({ length: count }, (_, i) => {
    const a = (360 * i) / count;
    const [x, y, z] = [cos(a) * cos(tilt), sin(a), cos(a) * sin(tilt)];
    return { x: x / (1 + z), y: y / (1 + z) };
  });
}
