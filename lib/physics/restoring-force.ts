import { g_SI } from "./constants";
import { restoringForce } from "./pendulum";

/**
 * Forces against displacement near a resting position. Displacement and force
 * are positive to the right, so a restoring force has the opposite sign to
 * the displacement.
 */

/** Hooke's law, F = −kx. N, for x in m and k in N/m. */
export function springForce(x: number, k: number): number {
  return x === 0 ? 0 : -k * x;
}

/**
 * The part of the weight along the path of a pendulum, F = −mg sin(s/L).
 * `s` is the distance of the bob from its lowest point, measured along the arc.
 */
export function pendulumArcForce(s: number, mass: number, length: number): number {
  return s === 0 ? 0 : restoringForce(s / length, mass);
}

/** Stiffness of a pendulum near its lowest point, mg/L, N/m. */
export function pendulumStiffness(mass: number, length: number): number {
  return (mass * g_SI) / length;
}

/** What a force does to a body displaced by `x`: +1 back, −1 away, 0 neither. */
export function pullsBack(x: number, force: number): -1 | 0 | 1 {
  const product = x * force;
  return product < 0 ? 1 : product > 0 ? -1 : 0;
}

export interface SpringRelease {
  /** Where the block is let go, from rest, m. */
  release: number;
  /** Stiffness, N/m. */
  k: number;
  /** kg. */
  mass: number;
}

/** Time for one full swing of a block on a spring, s. */
export function springPeriod({ k, mass }: Pick<SpringRelease, "k" | "mass">): number {
  return 2 * Math.PI * Math.sqrt(mass / k);
}

/** A block let go from rest on a frictionless surface, at time `t`. */
export function springState(t: number, s: SpringRelease): { x: number; v: number; force: number } {
  const omega = Math.sqrt(s.k / s.mass);
  const x = s.release * Math.cos(omega * t);
  return { x, v: -s.release * omega * Math.sin(omega * t), force: springForce(x, s.k) };
}
