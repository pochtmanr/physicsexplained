/**
 * Circular motion beyond v²/r: the velocity triangle at a finite angle, motion
 * round a circle at changing speed, the banked bend, the vertical loop and
 * shots fired round the Earth. SI units, angles in radians.
 */
import { EARTH_RADIUS_M, GM_EARTH_SI, g_SI } from "./constants";

// ── The velocity triangle ──────────────────────────────────────────────────

/**
 * A velocity of constant size v turned through `angle` on a circle of radius r:
 * the size of its change (the chord 2v sin(θ/2)), the time the turn takes and
 * the mean acceleration, change over time. As the angle shrinks the mean
 * acceleration tends to v²/r. `offCentre` is the angle between the change and
 * the direction from the starting point to the centre: half the turn.
 */
export function velocityTurn(v: number, r: number, angle: number) {
  const change = 2 * v * Math.sin(angle / 2);
  const time = (r * angle) / v;
  return { change, time, meanAccel: change / time, offCentre: angle / 2 };
}

/**
 * Acceleration at speed v on a circle of radius r while the speed changes at
 * `speedRate` (dv/dt): the inward and tangential parts and their sum.
 */
export function circularAccel(v: number, r: number, speedRate: number) {
  const inward = (v * v) / r;
  return { inward, tangential: speedRate, total: Math.hypot(inward, speedRate) };
}

// ── The banked bend ────────────────────────────────────────────────────────

/**
 * Forces on a car that takes a bend of radius r at speed v without slipping, on
 * a road tilted by `bank` with its low side towards the centre. The normal force
 * and the friction add with the weight to exactly m·v²/r, horizontal and inward.
 * `friction` is positive down the bank (inward) and negative up it.
 */
export function bankedCurve(mass: number, v: number, r: number, bank: number, g = g_SI) {
  const a = (v * v) / r;
  const normal = mass * (g * Math.cos(bank) + a * Math.sin(bank));
  const friction = mass * (a * Math.cos(bank) - g * Math.sin(bank));
  return {
    weight: mass * g,
    normal,
    friction,
    net: mass * a,
    /** Smallest coefficient of static friction that keeps the car on its line. */
    grip: Math.abs(friction) / normal,
  };
}

/** Speed at which a bank needs no friction: tan θ = v²/(g r). */
export function bankDesignSpeed(r: number, bank: number, g = g_SI): number {
  return Math.sqrt(g * r * Math.tan(bank));
}

/**
 * Slowest and fastest speed on a bank with coefficient of static friction mu.
 * The slowest is 0 if a parked car stays put; the fastest is Infinity if no
 * speed can push the car up the bank.
 */
export function bankSpeedRange(r: number, bank: number, mu: number, g = g_SI) {
  const t = Math.tan(bank);
  const low = (t - mu) / (1 + mu * t);
  const high = 1 - mu * t;
  return {
    min: low > 0 ? Math.sqrt(g * r * low) : 0,
    max: high > 0 ? Math.sqrt((g * r * (t + mu)) / high) : Infinity,
  };
}

/** Least speed at the top of a vertical circle at which contact or tension survives. */
export function loopTopSpeed(r: number, g = g_SI): number {
  return Math.sqrt(g * r);
}

// ── Newton's cannon ────────────────────────────────────────────────────────

export type ShotKind = "lands" | "circle" | "ellipse" | "escapes";

export interface Shot {
  kind: ShotKind;
  /** Launch distance from the Earth's centre, m. */
  r0: number;
  /** Eccentricity, negative when the launch is the far point of the ellipse. */
  e: number;
  /** Semi-major axis, m (negative for a hyperbola). */
  a: number;
  /** Angle at the Earth's centre from launch to landing, or 2π for a closed path. */
  sweep: number;
  /** Time of flight to the ground, or of one full turn, s. */
  time: number;
  /** Distance along the ground from below the gun to the landing point, m (or null). */
  range: number | null;
  /** Greatest distance from the centre on the path flown, m. */
  farthest: number;
}

/** Relative difference in speed from the circular one that still counts as a circle. */
const CIRCLE_TOLERANCE = 1e-3;

/** Signed-eccentricity conversion from the angle at the centre to the eccentric anomaly. */
function eccentricAnomaly(phi: number, e: number): number {
  return 2 * Math.atan2(Math.sqrt(1 - e) * Math.sin(phi / 2), Math.sqrt(1 + e) * Math.cos(phi / 2));
}

/**
 * A ball fired horizontally at speed v0 from height h above an airless,
 * spherical, non-rotating Earth. The launch point is an apsis of a conic
 * r = r0 (1 + e) / (1 + e cos φ) with e = v0² r0 / GM − 1.
 */
export function cannonShot(v0: number, h: number, R = EARTH_RADIUS_M, GM = GM_EARTH_SI): Shot {
  const r0 = R + h;
  const vc = Math.sqrt(GM / r0);
  const e = (v0 / vc) ** 2 - 1;
  const a = r0 / (1 - e);
  if (e >= 1) {
    return { kind: "escapes", r0, e, a, sweep: Math.acos(-1 / e), time: Infinity, range: null, farthest: Infinity };
  }
  const period = 2 * Math.PI * Math.sqrt(a ** 3 / GM);
  const opposite = (r0 * (1 + e)) / (1 - e);
  if (opposite <= R) {
    const sweep = Math.acos(((r0 * (1 + e)) / R - 1) / e);
    const E = eccentricAnomaly(sweep, e);
    const time = (period / (2 * Math.PI)) * (E - e * Math.sin(E));
    return { kind: "lands", r0, e, a, sweep, time, range: R * sweep, farthest: r0 };
  }
  const kind = Math.abs(v0 / vc - 1) <= CIRCLE_TOLERANCE ? "circle" : "ellipse";
  return { kind, r0, e, a, sweep: 2 * Math.PI, time: period, range: null, farthest: Math.max(r0, opposite) };
}

/** Point of a shot at angle φ from launch: +y through the gun, +x the way it fires. */
export function shotPoint(shot: Shot, phi: number) {
  const r = (shot.r0 * (1 + shot.e)) / (1 + shot.e * Math.cos(phi));
  return { x: r * Math.sin(phi), y: r * Math.cos(phi), r };
}

/** Angle φ reached t seconds after launch (elliptic paths), from Kepler's equation. */
export function shotAngle(shot: Shot, t: number, GM = GM_EARTH_SI): number {
  const { e, a } = shot;
  const M = Math.sqrt(GM / a ** 3) * Math.min(Math.max(t, 0), shot.time);
  let E = M;
  for (let i = 0; i < 30; i++) {
    const step = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= step;
    if (Math.abs(step) < 1e-12) break;
  }
  const turns = Math.round(E / (2 * Math.PI));
  const F = E - turns * 2 * Math.PI;
  return (
    turns * 2 * Math.PI +
    2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(F / 2), Math.sqrt(1 - e) * Math.cos(F / 2))
  );
}

/** Velocity of a shot at angle φ, m/s, in the axes of `shotPoint`. */
export function shotVelocity(shot: Shot, phi: number, GM = GM_EARTH_SI) {
  const h = Math.sqrt(GM * shot.r0 * (1 + shot.e));
  const { r } = shotPoint(shot, phi);
  const radial = (GM / h) * shot.e * Math.sin(phi);
  const along = h / r;
  return {
    x: radial * Math.sin(phi) + along * Math.cos(phi),
    y: radial * Math.cos(phi) - along * Math.sin(phi),
  };
}

// ── The falling Moon ───────────────────────────────────────────────────────

/** The Moon's mean distance (m) and sidereal period (s): NASA Moon Fact Sheet. */
export const MOON_DISTANCE_M = 3.844e8;
export const MOON_PERIOD_S = 27.3217 * 86400;
