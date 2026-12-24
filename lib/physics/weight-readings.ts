/**
 * Weight and what a scale shows, for the dictionary figures. SI units.
 * Weight here is m·g, the pull of the planet. The scale shows the force with
 * which it has to push the body, N = m·(g + a), a positive upwards.
 */
import { EARTH_RADIUS_M, GM_EARTH_SI, g_SI } from "./constants";

/** Force of the scale on a body of mass m that accelerates upwards at a, N. */
export function scaleForce(mass: number, a: number, g = g_SI): number {
  return Math.max(0, mass * (g + a));
}

/** The kilograms a scale made for the Earth prints for that force. */
export function scaleKilograms(force: number): number {
  return force / g_SI;
}

export type RideKind = "up" | "down" | "drop";

/** A ride: rest, one push, a steady stretch, an equal and opposite push, rest. */
export const RIDE = { rest: 1, ramp: 0.4, hold: 1.6, steady: 3 } as const;
/** Length of one push, s. */
const PUSH = RIDE.hold + 2 * RIDE.ramp;

const steadyTime = (kind: RideKind) => (kind === "drop" ? 0 : RIDE.steady);

export function rideDuration(kind: RideKind): number {
  return 2 * RIDE.rest + 2 * PUSH + steadyTime(kind);
}

/** One push of unit size: up in RIDE.ramp, level, down again. */
function push(t: number): number {
  if (t <= 0 || t >= PUSH) return 0;
  return Math.min(1, t / RIDE.ramp, (PUSH - t) / RIDE.ramp);
}

/** Acceleration of the first push: upwards, downwards, or free fall. */
export function rideAmplitude(kind: RideKind, a: number): number {
  return kind === "up" ? a : kind === "down" ? -a : -g_SI;
}

export function rideAcceleration(kind: RideKind, a: number, t: number): number {
  const first = t - RIDE.rest;
  const second = first - PUSH - steadyTime(kind);
  return rideAmplitude(kind, a) * (push(first) - push(second)) || 0;
}

export interface RideState {
  a: number;
  v: number;
  /** Height above the start, m. */
  y: number;
}

/** Speed and height at time t, by Simpson steps short enough for the ramps. */
export function rideState(kind: RideKind, a: number, t: number): RideState {
  const end = Math.min(Math.max(t, 0), rideDuration(kind));
  const n = Math.max(1, Math.ceil(end / 0.02));
  const h = end / n;
  let v = 0;
  let y = 0;
  for (let i = 0; i < n; i++) {
    const a0 = rideAcceleration(kind, a, i * h);
    const a1 = rideAcceleration(kind, a, (i + 0.5) * h);
    const a2 = rideAcceleration(kind, a, (i + 1) * h);
    y += v * h + (h * h * (a0 + 2 * a1)) / 6;
    v += (h * (a0 + 4 * a1 + a2)) / 6;
  }
  return { a: rideAcceleration(kind, a, end), v, y };
}

// ---- weight above the Earth ----

/** Strength of gravity at a height, from standard gravity at the ground, m/s². */
export function gravityAtHeight(height: number): number {
  return g_SI * (EARTH_RADIUS_M / (EARTH_RADIUS_M + height)) ** 2;
}

export function weightAtHeight(mass: number, height: number): number {
  return mass * gravityAtHeight(height);
}

/** Speed of a circular orbit at a height, m/s. */
export function orbitSpeed(height: number): number {
  return Math.sqrt(GM_EARTH_SI / (EARTH_RADIUS_M + height));
}
