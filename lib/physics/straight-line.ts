/**
 * Motion along a line with constant acceleration, for FIG.01 (motion in a
 * straight line). SI units throughout. Drag is in `free-fall-drag.ts`.
 */

import { g_SI } from "./constants";
import { SHAPE_FACTOR, inclineAcceleration } from "./rolling";

/** x = x₀ + v₀t + ½at² */
export function positionAt(x0: number, v0: number, a: number, t: number): number {
  return x0 + v0 * t + 0.5 * a * t * t;
}

/** v = v₀ + at */
export function velocityAt(v0: number, a: number, t: number): number {
  return v0 + a * t;
}

/** Average velocity from t to t + dt: the slope of the secant of x(t). */
export function averageVelocity(v0: number, a: number, t: number, dt: number): number {
  // (x(t + dt) − x(t)) / dt, simplified so that a tiny dt loses no digits.
  return v0 + a * (t + dt / 2);
}

/** Time to cover the distance d from rest: d = ½at² solved for t. */
export function timeFromRest(d: number, a: number): number {
  return Math.sqrt((2 * d) / a);
}

/** The area under v = v₀ + at from 0 to t, cut the way Oresme cut it. */
export interface VelocityArea {
  /** v₀·t: the distance at the starting speed. */
  rectangle: number;
  /** ½·at·t: the distance added by speeding up. */
  triangle: number;
  /** The whole distance. */
  total: number;
  /** (v₀ + v)/2: the constant speed that covers the same distance in the same time. */
  meanSpeed: number;
}

export function velocityArea(v0: number, a: number, t: number): VelocityArea {
  const rectangle = v0 * t;
  const triangle = 0.5 * a * t * t;
  return {
    rectangle,
    triangle,
    total: rectangle + triangle,
    meanSpeed: (v0 + velocityAt(v0, a, t)) / 2,
  };
}

/** Distances in n equal time intervals from rest, in units of the first: 1, 3, 5, … */
export function oddNumbers(n: number): number[] {
  return Array.from({ length: n }, (_, i) => 2 * i + 1);
}

/** Length of the ramp in FIG.01a, m: Galileo's board of 12 braccia, about 7 m. */
export const RAMP_LENGTH_M = 7;

/** What goes down the ramp: a solid ball rolling without slipping, or a block without friction. */
export type RampBody = "ball" | "block";

/** Acceleration down a ramp, m/s²: g·sin θ for the block, 5/7 of it for the ball. */
export function rampAcceleration(body: RampBody, thetaRadians: number): number {
  return inclineAcceleration(body === "ball" ? SHAPE_FACTOR.solidSphere : 0, thetaRadians, g_SI);
}

/** Time to cover the whole ramp from rest, s. */
export function rampTime(body: RampBody, thetaRadians: number): number {
  return timeFromRest(RAMP_LENGTH_M, rampAcceleration(body, thetaRadians));
}
