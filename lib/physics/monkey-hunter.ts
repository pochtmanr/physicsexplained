/**
 * The monkey and the hunter: a dart aimed straight at a target that lets go
 * at the instant of the shot. SI units, dart from the origin, +y up, no air.
 */
import { G_EARTH } from "./projectile";

/** How far anything has fallen `t` seconds after it was let go, m. */
export function fallenBy(t: number): number {
  return 0.5 * G_EARTH * t * t;
}

export interface AimedShot {
  vx: number;
  vy: number;
  /** When the dart is level with the target's distance, s. */
  tCross: number;
  /** Height of both at that moment; negative if the ground comes first, m. */
  meetY: number;
  meets: boolean;
  /** When they meet, or when the dart lands short, s. */
  endT: number;
}

/** A dart of the given speed aimed at a target at (dx, dy). */
export function aimedShot(speed: number, dx: number, dy: number): AimedShot {
  const distance = Math.hypot(dx, dy);
  const vx = (speed * dx) / distance;
  const vy = (speed * dy) / distance;
  const tCross = dx / vx;
  const meetY = dy - fallenBy(tCross);
  const meets = meetY > 0;
  return { vx, vy, tCross, meetY, meets, endT: meets ? tCross : (2 * vy) / G_EARTH };
}

/** The slowest dart that still reaches the target before both land, m/s. */
export function slowestHit(dx: number, dy: number): number {
  return Math.hypot(dx, dy) * Math.sqrt(G_EARTH / (2 * dy));
}
