/**
 * Motion for the figures of the dictionary articles on velocity, derivative,
 * free fall and the kinematic equations. SI units, no state.
 */
import { g_SI } from "./constants";
import { timeFromRest } from "./straight-line";

// ── One lap of a round track ───────────────────────────────────────────────

/** Length of the track, m. */
export const LAP_M = 400;
export const TRACK_RADIUS_M = LAP_M / (2 * Math.PI);

/** Place on the track after a distance s: starts at angle 0, runs anticlockwise. */
export function trackPoint(s: number): { x: number; y: number } {
  const a = s / TRACK_RADIUS_M;
  return { x: TRACK_RADIUS_M * Math.cos(a), y: TRACK_RADIUS_M * Math.sin(a) };
}

/** Straight-line distance from the start after running a distance s. */
export function lapDisplacement(s: number): number {
  return 2 * TRACK_RADIUS_M * Math.abs(Math.sin(s / (2 * TRACK_RADIUS_M)));
}

/** Size of the average velocity since the start; at t = 0 it is the velocity itself. */
export function lapAverageVelocity(speed: number, t: number): number {
  return t <= 0 ? speed : lapDisplacement(speed * t) / t;
}

// ── Two cars on one road ───────────────────────────────────────────────────

export type RoadFrame = "road" | "a" | "b";

/** Velocity of the chosen observer over the road, m/s. */
export function observerVelocity(frame: RoadFrame, vA: number, vB: number): number {
  return frame === "a" ? vA : frame === "b" ? vB : 0;
}

/** Velocity seen by an observer who moves at u: v − u. */
export function velocityFrom(v: number, u: number): number {
  return v - u;
}

/** When A, starting `gap` metres behind B, is level with it; null if never. */
export function meetingTime(vA: number, vB: number, gap: number): number | null {
  const closing = vA - vB;
  return closing > 0 ? gap / closing : null;
}

// ── Curves and their derivatives ───────────────────────────────────────────

export type CurveId = "square" | "sine" | "exponential" | "corner";

export interface CurveSpec {
  f: (x: number) => number;
  /** Null where the curve has no single slope. */
  slope: (x: number) => number | null;
  x: readonly [number, number];
  y: readonly [number, number];
  dy: readonly [number, number];
  start: number;
}

export const CURVES: Readonly<Record<CurveId, CurveSpec>> = {
  square: { f: (x) => x * x, slope: (x) => 2 * x, x: [-3, 3], y: [-2, 10], dy: [-7, 7], start: 1.5 },
  sine: { f: Math.sin, slope: Math.cos, x: [-6, 6], y: [-1.6, 1.6], dy: [-1.6, 1.6], start: 1 },
  exponential: { f: Math.exp, slope: Math.exp, x: [-3, 3], y: [-2, 21], dy: [-2, 21], start: 1 },
  corner: {
    f: Math.abs,
    slope: (x) => (x === 0 ? null : Math.sign(x)),
    x: [-3, 3],
    y: [-1, 4],
    dy: [-2, 2],
    start: 1,
  },
};

// ── The same drop on four worlds ───────────────────────────────────────────

export type WorldId = "moon" | "mars" | "earth" | "jupiter";

/** Acceleration of free fall, m/s². Jupiter: at the 1 bar level, for it has no ground (NASA fact sheets). */
export const WORLD_GRAVITY: Readonly<Record<WorldId, number>> = {
  moon: 1.62,
  mars: 3.71,
  earth: g_SI,
  jupiter: 23.1,
};

export interface Drop {
  /** Time to fall the height from rest, s. */
  time: number;
  /** Speed at the end, m/s. */
  speed: number;
}

export function dropOn(world: WorldId, height: number): Drop {
  const g = WORLD_GRAVITY[world];
  return { time: timeFromRest(height, g), speed: Math.sqrt(2 * g * height) };
}

// ── Braking ────────────────────────────────────────────────────────────────

/** Time and distance to stop from v0 at a steady deceleration (a positive number). */
export function stopping(v0: number, braking: number): { time: number; distance: number } {
  return { time: v0 / braking, distance: (v0 * v0) / (2 * braking) };
}

/** Speed after braking over a distance d; zero once stopped. */
export function speedAfterDistance(v0: number, braking: number, d: number): number {
  return Math.sqrt(Math.max(0, v0 * v0 - 2 * braking * d));
}
