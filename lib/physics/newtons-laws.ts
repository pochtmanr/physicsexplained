/**
 * Newton's three laws in worked cases: the free-body diagrams of FIG.03, the
 * coasting block, a constant force applied in steps, and two bodies pushing
 * each other apart. No rendering.
 *
 * Free-body axes: x runs along the surface and y away from it. For the slope
 * x points down the slope; for the rope it points the way the block is pulled;
 * for the lift only y is used and it points up.
 */
import { g_SI } from "./constants";

export type ForceKey = "weight" | "normal" | "friction" | "tension";

export interface PlaneVector {
  x: number;
  y: number;
}

export interface BodyForce extends PlaneVector {
  key: ForceKey;
}

export interface FreeBody {
  /** Mass of the body, kg. */
  mass: number;
  /** Every force on the body, N, in the order it is added up. */
  forces: readonly BodyForce[];
  /** Their vector sum, N. */
  net: PlaneVector;
  /** The acceleration that sum gives, m/s². */
  acceleration: PlaneVector;
}

/** Vector sum of any number of forces. */
export function netForce(forces: readonly PlaneVector[]): PlaneVector {
  return forces.reduce<PlaneVector>((sum, f) => ({ x: sum.x + f.x, y: sum.y + f.y }), { x: 0, y: 0 });
}

function freeBody(mass: number, forces: readonly BodyForce[]): FreeBody {
  const net = netForce(forces);
  return { mass, forces, net, acceleration: { x: net.x / mass, y: net.y / mass } };
}

/** Size of the named force on a body, N; 0 when it does not act. */
export function forceSize(body: FreeBody, key: ForceKey): number {
  const force = body.forces.find((f) => f.key === key);
  return force ? Math.hypot(force.x, force.y) : 0;
}

/**
 * A block already sliding down a slope of angle `angle` (radians) with kinetic
 * friction. Friction points up the slope whatever its size, so on a gentle
 * slope the net force does too and the block slows down.
 */
export function blockOnSlope(mass: number, angle: number, muKinetic: number, g = g_SI): FreeBody {
  const weight = mass * g;
  const normal = weight * Math.cos(angle);
  return freeBody(mass, [
    { key: "weight", x: weight * Math.sin(angle), y: -weight * Math.cos(angle) },
    { key: "normal", x: 0, y: normal },
    { key: "friction", x: -muKinetic * normal, y: 0 },
  ]);
}

/**
 * A person standing in a lift whose acceleration (up positive) is given. The
 * floor supplies whatever force that acceleration needs: N = m (g + a), and
 * never less than zero, since a floor cannot pull.
 */
export function personInLift(mass: number, acceleration: number, g = g_SI): FreeBody {
  return freeBody(mass, [
    { key: "weight", x: 0, y: -mass * g },
    { key: "normal", x: 0, y: Math.max(0, mass * (g + acceleration)) },
  ]);
}

/**
 * A block sliding along a level floor, pulled by a rope at `angle` (radians)
 * above the floor. The upward part of the pull relieves the floor:
 * N = m g − T sin α, and with it the friction.
 */
export function blockOnRope(
  mass: number,
  tension: number,
  angle: number,
  muKinetic: number,
  g = g_SI,
): FreeBody {
  const weight = mass * g;
  const normal = Math.max(0, weight - tension * Math.sin(angle));
  return freeBody(mass, [
    { key: "normal", x: 0, y: normal },
    { key: "tension", x: tension * Math.cos(angle), y: tension * Math.sin(angle) },
    { key: "weight", x: 0, y: -weight },
    { key: "friction", x: -muKinetic * normal, y: 0 },
  ]);
}

/** Distance a push of speed `v0` carries a block before kinetic friction stops it, m. */
export function coastDistance(v0: number, muKinetic: number, g = g_SI): number {
  return muKinetic > 0 ? (v0 * v0) / (2 * muKinetic * g) : Infinity;
}

/** Motion along a line after a constant acceleration has acted for `dt`. */
export function advanceUniform(state: { x: number; v: number }, a: number, dt: number) {
  return { x: state.x + state.v * dt + 0.5 * a * dt * dt, v: state.v + a * dt };
}

/** Speed gained by the time a distance `distance` has been covered at constant acceleration. */
export function speedAfterDistance(v: number, a: number, distance: number): number {
  return Math.sqrt(Math.max(0, v * v + 2 * a * distance));
}

/**
 * One of two bodies pushing each other apart from rest: a constant force acts
 * for `pushTime` and leaves it with `finalSpeed`, then it glides.
 */
export function pushedApart(t: number, finalSpeed: number, pushTime: number): { x: number; v: number } {
  if (t < pushTime) {
    const v = (finalSpeed * t) / pushTime;
    return { x: 0.5 * v * t, v };
  }
  return { x: finalSpeed * (t - pushTime / 2), v: finalSpeed };
}
