/**
 * Two discs, two rules for angular velocity. A vinyl record turns at a
 * constant ω, so the groove passes the needle at v = ω·r. A compact disc is
 * read at a constant v, so its motor turns it at ω = v/r.
 *
 * Pure functions and constants, SI units (metres, seconds, radians).
 */

/** Turns per minute to radians per second. */
export function rpmToRadPerSecond(rpm: number): number {
  return (rpm * 2 * Math.PI) / 60;
}

/** Radians per second to turns per minute. */
export function radPerSecondToRpm(omega: number): number {
  return (omega * 60) / (2 * Math.PI);
}

export type DiscKind = "record" | "cd";

export interface DiscSpec {
  /** Radius of the whole disc. */
  edge: number;
  /** Radii between which music is stored. */
  inner: number;
  outer: number;
}

/**
 * Record: a 12-inch LP by the RIAA standard (outer diameter 11⅞ in, outermost
 * groove 11½ in, innermost 4¾ in). Compact disc: 120 mm across, programme
 * area from 25 to 58 mm.
 */
export const DISCS: Readonly<Record<DiscKind, DiscSpec>> = {
  record: { edge: 0.1508, inner: 0.0603, outer: 0.146 },
  cd: { edge: 0.06, inner: 0.025, outer: 0.058 },
};

/** 33⅓ turns per minute. */
export const RECORD_OMEGA = rpmToRadPerSecond(100 / 3);
/** Middle of the 1.2 to 1.4 m/s allowed for an audio CD. */
export const CD_SPEED = 1.3;

/** Angular velocity of the disc while it is being read at radius r, rad/s. */
export function discOmega(kind: DiscKind, r: number): number {
  return kind === "record" ? RECORD_OMEGA : CD_SPEED / r;
}

/** Speed at which the track passes the needle or the laser at radius r, m/s. */
export function discSpeed(kind: DiscKind, r: number): number {
  return kind === "record" ? RECORD_OMEGA * r : CD_SPEED;
}
