/**
 * What a gun of fixed speed can reach, without air. SI units, launch at the
 * origin, +y up, angles in radians.
 */
import { G_EARTH } from "./projectile";

/** Height of the path above a point at distance `x`: x·tanθ − g·x²/(2v²cos²θ). */
export function heightAt(x: number, speed: number, angle: number, g: number = G_EARTH): number {
  return x * Math.tan(angle) - (g * x * x) / (2 * (speed * Math.cos(angle)) ** 2);
}

/**
 * Height of Torricelli's safety parabola above a point at distance `x`:
 * v²/2g − g·x²/2v². Nothing fired at `speed` rises above it.
 */
export function safetyParabola(x: number, speed: number, g: number = G_EARTH): number {
  return (speed * speed) / (2 * g) - (g * x * x) / (2 * speed * speed);
}

/**
 * The launch angles whose path passes through (x, y), x > 0, lower one first.
 * Two inside the safety parabola, one on it, none beyond it.
 */
export function anglesThrough(x: number, y: number, speed: number, g: number = G_EARTH): number[] {
  // y = x·tanθ − (g·x²/2v²)(1 + tan²θ) is a quadratic in tanθ.
  const k = (g * x * x) / (2 * speed * speed);
  const disc = x * x - 4 * k * (y + k);
  if (disc < -1e-9 * x * x) return [];
  const root = Math.sqrt(Math.max(0, disc));
  if (root < 1e-6 * x) return [Math.atan(x / (2 * k))];
  return [Math.atan((x - root) / (2 * k)), Math.atan((x + root) / (2 * k))];
}
