/**
 * Stellar aberration: the tilt of starlight for a moving observer, and the yearly path it gives a star.
 * Angles in radians unless a name says arcseconds.
 */
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { gamma } from "@/lib/physics/relativity/types";

export const ARCSEC_PER_RAD = (180 * 3600) / Math.PI;
/** Constant of aberration at J2000, arcseconds. */
export const ABERRATION_CONSTANT = 20.49552;
/** Obliquity of the ecliptic at J2000, degrees. */
const OBLIQUITY = 23.4393;
const rad = (deg: number) => (deg * Math.PI) / 180;

/** v/c as an angle in arcseconds. */
export const aberrationConstant = (v: number, c = SPEED_OF_LIGHT): number => (v / c) * ARCSEC_PER_RAD;

/** Tilt of a telescope, in its own frame, for a star square to the motion: sin α = β. */
export function telescopeTilt(beta: number): number {
  if (Math.abs(beta) >= 1) throw new RangeError(`telescopeTilt: |beta| must be below 1 (got ${beta})`);
  return Math.asin(beta);
}

/** The same tube seen from the frame of the star, where it is contracted along the motion: tan α = tan α′ / γ. */
export const tiltInStarFrame = (tilt: number, beta: number): number => Math.atan(Math.tan(tilt) / gamma(beta));

/**
 * Sideways distance from the axis of the tube to the light, in the frame of the star, after the light
 * has come down `depth`. Positive means the light has fallen behind the tube.
 */
export function lightOffAxis(depth: number, tilt: number, beta: number): number {
  return depth * (beta - Math.tan(tiltInStarFrame(tilt, beta)));
}

/** Ecliptic longitude and latitude (degrees) from right ascension and declination (degrees). */
export function eclipticCoordinates(ra: number, dec: number): { lon: number; lat: number } {
  const [a, d, e] = [rad(ra), rad(dec), rad(OBLIQUITY)];
  const lat = Math.asin(Math.sin(d) * Math.cos(e) - Math.cos(d) * Math.sin(e) * Math.sin(a));
  const lon = Math.atan2(Math.sin(a) * Math.cos(e) + Math.tan(d) * Math.sin(e), Math.cos(a));
  return { lon: ((lon * 180) / Math.PI + 360) % 360, lat: (lat * 180) / Math.PI };
}

export interface SkyShift {
  /** Along the ecliptic, arcseconds on the sky, positive in the direction the Sun moves. */
  along: number;
  /** Towards the north pole of the ecliptic, arcseconds. */
  north: number;
}

/** Shift by aberration when the Sun is at ecliptic longitude `sun` (degrees), for a circular orbit. */
export function aberrationShift(lon: number, lat: number, sun: number, k = ABERRATION_CONSTANT): SkyShift {
  const d = rad(sun - lon);
  return { along: -k * Math.cos(d), north: -k * Math.sin(d) * Math.sin(rad(lat)) };
}

/** Shift by parallax `p` (arcseconds) at the same moment: a quarter of a year out of step. */
export function parallaxShift(lon: number, lat: number, sun: number, p: number): SkyShift {
  const d = rad(sun - lon);
  return { along: p * Math.sin(d), north: -p * Math.cos(d) * Math.sin(rad(lat)) };
}

/** Longitude of the Sun `months` after 1 January, taking its yearly motion as even (0° on 20 March). */
export const sunLongitude = (months: number): number => ((((months / 12) * 365.25 - 79) / 365.25) * 360 + 720) % 360;

/** Stars of the figure: position (degrees, J2000) and parallax (arcseconds). */
export const ABERRATION_STARS = {
  eltanin: { ra: 269.15, dec: 51.49, parallax: 0.0211 },
  proxima: { ra: 217.43, dec: -62.68, parallax: 0.7681 },
  sirius: { ra: 101.29, dec: -16.72, parallax: 0.3789 },
  aldebaran: { ra: 68.98, dec: 16.51, parallax: 0.0489 },
} as const;
export type AberrationStar = keyof typeof ABERRATION_STARS;
