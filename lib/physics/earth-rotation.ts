import { GM_EARTH_SI } from "@/lib/physics/constants";
import { EARTH_OMEGA, foucaultRotationPeriodHours } from "@/lib/physics/rotating-frame";

/** What the Earth's rotation does at one place on the ground. */

/** Equatorial and polar radius of the Earth, m (WGS 84). */
export const EARTH_EQUATOR_RADIUS_M = 6378137;
export const EARTH_POLAR_RADIUS_M = 6356752.3142;
/** How strongly the equatorial bulge shapes the Earth's gravity (WGS 84, no unit). */
export const EARTH_J2 = 1.08263e-3;

const RAD = Math.PI / 180;

/** Turning of the ground about the local vertical, rad/s. Positive (anticlockwise from above) in the north. */
export function verticalSpin(latitudeDeg: number): number {
  return EARTH_OMEGA * Math.sin(latitudeDeg * RAD);
}

/** The rest of the rotation, along the ground towards the north, rad/s. */
export function levelSpin(latitudeDeg: number): number {
  return EARTH_OMEGA * Math.cos(latitudeDeg * RAD);
}

/** rad/s to degrees an hour. */
export const toDegreesPerHour = (radPerSecond: number) => (radPerSecond / RAD) * 3600;

/** Centrifugal acceleration at the equator, m/s². */
export const EQUATOR_CENTRIFUGAL = EARTH_OMEGA ** 2 * EARTH_EQUATOR_RADIUS_M;

/** Pull of the Earth's mass alone at sea level, bulge included, m/s². */
export const EQUATOR_ATTRACTION =
  (GM_EARTH_SI / EARTH_EQUATOR_RADIUS_M ** 2) * (1 + 1.5 * EARTH_J2);
export const POLE_ATTRACTION = (GM_EARTH_SI / EARTH_POLAR_RADIUS_M ** 2) *
  (1 - 3 * EARTH_J2 * (EARTH_EQUATOR_RADIUS_M / EARTH_POLAR_RADIUS_M) ** 2);

// ── Foucault's pendulum ────────────────────────────────────────────────────

/**
 * How far the plane of swing has turned over the ground after `hours`, in
 * degrees seen from above. Positive is clockwise, as in the north.
 */
export function swingPlaneTurn(latitudeDeg: number, hours: number): number {
  return toDegreesPerHour(verticalSpin(latitudeDeg)) * hours;
}

/** Hours for a full turn of the plane; infinite at the equator. */
export function fullTurnHours(latitudeDeg: number): number {
  return foucaultRotationPeriodHours(latitudeDeg);
}

/** Smallest latitude, in degrees, at which a full turn takes no longer than `hours`. */
export function latitudeForFullTurn(hours: number): number {
  const s = foucaultRotationPeriodHours(90) / hours;
  return s >= 1 ? 90 : Math.asin(s) / RAD;
}
