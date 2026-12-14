import { ELEMENTARY_CHARGE, K_COULOMB, g_SI } from "./constants";
import { gravitationalPE, springPE } from "./energy";

/**
 * Two models for the dictionary article on potential energy.
 *
 * 1. A bead that slides without friction along a wire with two valleys. The
 *    coordinate is the distance `s` along the wire, so the motion is exactly
 *    one-dimensional: m·s″ = −dU/ds with U = m·g·h(s), whatever the shape.
 * 2. Three potential energies whose zero can be put anywhere.
 */

// ---- The wire ----

/** Length of the wire, m. */
export const WIRE_LENGTH = 20;
export const BEAD_MASS = 1; // kg

const W = (2 * Math.PI) / WIRE_LENGTH;
/** Shape of the wire, m: ends at 3 m, a shallow valley, a hill, a deeper valley. */
const MEAN = 1.5;
const VALLEYS = 0.95;
const ENDS = 0.55;
const UNEVEN = 0.3;

/** Height of the wire at distance `s` along it, m. */
export function wireHeight(s: number): number {
  return (
    MEAN +
    VALLEYS * Math.cos(2 * W * s) +
    ENDS * Math.cos(W * s) +
    UNEVEN * (Math.sin(W * s) - 0.5 * Math.sin(2 * W * s))
  );
}

/** dh/ds: the sine of the wire's angle to the horizontal, so always between −1 and 1. */
export function wireSlope(s: number): number {
  return (
    W *
    (-2 * VALLEYS * Math.sin(2 * W * s) -
      ENDS * Math.sin(W * s) +
      UNEVEN * (Math.cos(W * s) - Math.cos(2 * W * s)))
  );
}

/** Potential energy of the bead, J, with the zero at height 0. */
export const beadPotential = (s: number) => gravitationalPE(BEAD_MASS, wireHeight(s), g_SI);

/** Force along the wire, N, positive towards larger `s`: F = −dU/ds. */
export const beadForce = (s: number) => -BEAD_MASS * g_SI * wireSlope(s);

export interface BeadPath {
  /** Time between samples, s. */
  dt: number;
  s: readonly number[];
  /** Speed along the wire, m/s, positive towards larger `s`. */
  v: readonly number[];
}

/** The motion after release at rest from `s0`, by velocity Verlet. */
export function beadPath(s0: number, duration: number, dt = 1 / 480): BeadPath {
  const s = [s0];
  const v = [0];
  const steps = Math.ceil(duration / dt);
  for (let i = 0; i < steps; i++) {
    const half = v[i]! + ((beadForce(s[i]!) / BEAD_MASS) * dt) / 2;
    const next = s[i]! + half * dt;
    s.push(next);
    v.push(half + ((beadForce(next) / BEAD_MASS) * dt) / 2);
  }
  return { dt, s, v };
}

/** Position and speed at time `t`, between the two nearest samples. */
export function beadAt(path: BeadPath, t: number): { s: number; v: number } {
  const at = Math.min(Math.max(0, t / path.dt), path.s.length - 1);
  const i = Math.min(Math.floor(at), path.s.length - 2);
  const f = at - i;
  return {
    s: path.s[i]! + (path.s[i + 1]! - path.s[i]!) * f,
    v: path.v[i]! + (path.v[i + 1]! - path.v[i]!) * f,
  };
}

/**
 * The stretch of wire a bead released at rest from `s0` can reach: where its
 * total energy still covers the potential energy. Both ends are turning
 * points, unless the bead would run off the end of the wire.
 */
export function turningPoints(s0: number): [number, number] {
  const energy = beadPotential(s0);
  const other = (dir: 1 | -1): number => {
    const step = 0.01 * dir;
    let from = s0 + step;
    // Uphill on this side from the very start: the release point itself.
    if (beadPotential(from) >= energy) return s0;
    while (from > 0 && from < WIRE_LENGTH && beadPotential(from) < energy) from += step;
    if (from <= 0) return 0;
    if (from >= WIRE_LENGTH) return WIRE_LENGTH;
    let inside = from - step;
    for (let i = 0; i < 40; i++) {
      const mid = (inside + from) / 2;
      if (beadPotential(mid) < energy) inside = mid;
      else from = mid;
    }
    return inside;
  };
  return [other(-1), other(1)];
}

// ---- A zero of your choice ----

/** GM of the Earth, m³/s², and its mean radius, m (NASA fact sheet). */
export const GM_EARTH = 3.986e14;
export const EARTH_RADIUS = 6.371e6;
export const SPRING_STIFFNESS = 200; // N/m

export type PotentialSystem = "ground" | "space" | "spring";

/**
 * Potential energy with the textbook zero (floor, infinitely far, natural
 * length), J. `x` is the height in m, the distance from the Earth's centre in
 * Earth radii, or the stretch in m. Masses are 1 kg.
 */
export function standardPotential(system: PotentialSystem, x: number): number {
  if (system === "ground") return gravitationalPE(1, x, g_SI);
  if (system === "spring") return springPE(SPRING_STIFFNESS, x);
  return x === Infinity ? 0 : -GM_EARTH / (x * EARTH_RADIUS);
}

/** The same energy measured from a zero at `zeroAt`, J. */
export function potentialFrom(system: PotentialSystem, x: number, zeroAt: number): number {
  return standardPotential(system, x) - standardPotential(system, zeroAt);
}

/** Force in the direction of growing `x`, N: −dU/dx. The zero does not enter. */
export function potentialForce(system: PotentialSystem, x: number): number {
  if (system === "ground") return -g_SI;
  if (system === "spring") return -SPRING_STIFFNESS * x;
  return -GM_EARTH / (x * EARTH_RADIUS) ** 2;
}

/** Potential energy of an electron and a proton a distance `r` (m) apart, J. */
export function electronProtonPotential(r: number): number {
  return (-K_COULOMB * ELEMENTARY_CHARGE ** 2) / r;
}
