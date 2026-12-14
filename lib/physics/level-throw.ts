/**
 * Two balls leaving the same height at the same moment, one dropped and one
 * thrown level. No air. SI units, height measured up from the ground.
 */
import { G_EARTH } from "./projectile";

/** Time until either ball lands, s. The throw speed does not enter. */
export function fallTime(height: number): number {
  return Math.sqrt((2 * height) / G_EARTH);
}

/** Height of both balls after `time`, m. */
export function fallHeight(time: number, height: number): number {
  return Math.max(0, height - 0.5 * G_EARTH * time * time);
}

/** Downward speed of both balls after `time`, m/s. */
export function fallSpeed(time: number): number {
  return G_EARTH * time;
}
