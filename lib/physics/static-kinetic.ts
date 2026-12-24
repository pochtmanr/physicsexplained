/**
 * Dry friction against a growing push, and a sphere's two kinds of drag.
 *
 * A block rests on a level floor and is pushed with a force that grows at a
 * steady rate from zero. Static friction matches the push until it reaches
 * μ_s·N; from then on the block slides against kinetic friction μ_k·N.
 * All in SI units.
 */

import { g_SI } from "@/lib/physics/constants";

/**
 * Typical coefficients, from OpenStax, University Physics Vol. 1, Table 6.1
 * ("Approximate Coefficients of Static and Kinetic Friction").
 */
export const FRICTION_PAIRS = {
  wood: { muStatic: 0.5, muKinetic: 0.3 },
  steel: { muStatic: 0.6, muKinetic: 0.3 },
  rubber: { muStatic: 1.0, muKinetic: 0.7 },
  teflon: { muStatic: 0.04, muKinetic: 0.04 },
} as const;
export type FrictionPairId = keyof typeof FRICTION_PAIRS;

export interface PushSetup {
  /** Mass of the block, kg. */
  mass: number;
  muStatic: number;
  muKinetic: number;
  /** How fast the push grows, N/s. */
  pushRate: number;
}

/** Friction on a block that started at rest, against a slowly raised push (N). */
export function frictionAgainstPush(push: number, normal: number, muStatic: number, muKinetic: number): number {
  return push <= muStatic * normal ? push : muKinetic * normal;
}

/** Normal force on a level floor (N). */
export const levelNormal = (mass: number): number => mass * g_SI;

/** Time at which the push reaches the static limit (s). */
export function slipTime({ mass, muStatic, pushRate }: PushSetup): number {
  return (muStatic * levelNormal(mass)) / pushRate;
}

export interface PushState {
  push: number;
  friction: number;
  sliding: boolean;
  /** Acceleration, speed and distance slid (SI). */
  a: number;
  v: number;
  x: number;
}

/**
 * The block at time `t`. After slipping, m·a = R·t − μ_k·N, integrated twice
 * exactly with τ measured from the slip:
 *   v = (J·τ + R·τ²/2)/m,  x = (J·τ²/2 + R·τ³/6)/m,  J = (μ_s − μ_k)·N.
 */
export function pushedBlockAt(t: number, setup: PushSetup): PushState {
  const { mass, muStatic, muKinetic, pushRate } = setup;
  const normal = levelNormal(mass);
  const push = pushRate * Math.max(0, t);
  const tau = t - slipTime(setup);
  if (tau <= 0) return { push, friction: push, sliding: false, a: 0, v: 0, x: 0 };
  const jump = (muStatic - muKinetic) * normal;
  return {
    push,
    friction: muKinetic * normal,
    sliding: true,
    a: (jump + pushRate * tau) / mass,
    v: (jump * tau + (pushRate * tau * tau) / 2) / mass,
    x: ((jump * tau * tau) / 2 + (pushRate * tau ** 3) / 6) / mass,
  };
}

/** Time at which the block has slid `distance` metres (s). */
export function timeToSlide(distance: number, setup: PushSetup): number {
  let lo = slipTime(setup);
  // With no jump at all the cubic term alone gives this time, so it bounds the answer.
  let hi = lo + Math.cbrt((6 * setup.mass * distance) / setup.pushRate);
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (pushedBlockAt(mid, setup).x < distance) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Terminal speed under drag k·v²: √(m·g/k). */
export function terminalSpeedQuadratic(mass: number, k: number): number {
  return k <= 0 ? Infinity : Math.sqrt((mass * g_SI) / k);
}

/**
 * Reynolds number, on the diameter, at which Stokes' term 6πηrv equals the
 * quadratic term ½ρC_dπr²v² for a sphere: 24/C_d, whatever the size and fluid.
 */
export function sphereCrossoverReynolds(dragCoefficient: number): number {
  return 24 / dragCoefficient;
}
