import { exactLargeAnglePeriod, smallAnglePeriod } from "./pendulum";

export const SECONDS_PER_DAY = 86400;

/**
 * Period of a pendulum released at `theta0` (radians) as a multiple of its
 * period for very small swings. The same for every length and every gravity.
 */
export function periodStretch(theta0: number): number {
  return exactLargeAnglePeriod(theta0, 1) / smallAnglePeriod(1);
}

/**
 * Seconds a day lost by a clock that was set to keep time with very small
 * swings but swings to `theta0` (radians) instead.
 */
export function secondsLostPerDay(theta0: number): number {
  return SECONDS_PER_DAY * (1 - 1 / periodStretch(theta0));
}

/** Swings by which a pendulum of period `slow` is behind one of period `fast` after `t`. */
export function swingsBehind(t: number, fast: number, slow: number): number {
  return t / fast - t / slow;
}
