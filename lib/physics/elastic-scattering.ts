import { elasticCollision } from "./momentum";

/**
 * Elastic collisions with a target at rest, in one and two dimensions, and
 * what they do to a neutron. Speeds are fractions of the projectile's
 * incoming speed, masses are multiples of the projectile's mass.
 */

export interface HeadOnOutcome {
  /** Velocity of the projectile afterwards; negative means it bounced back. */
  projectile: number;
  /** Velocity of the target afterwards. */
  target: number;
  /** Share of the kinetic energy handed to the target, 0 to 1. */
  share: number;
}

/** Head-on hit, for a mass ratio target ÷ projectile. */
export function headOnOutcome(ratio: number): HeadOnOutcome {
  const { vA, vB } = elasticCollision(1, 1, ratio, 0);
  return { projectile: vA, target: vB, share: (4 * ratio) / (1 + ratio) ** 2 };
}

export interface Vec {
  x: number;
  y: number;
}

export interface GlancingOutcome {
  /** Unit vector along the line of centres at contact, projectile → target. */
  normal: Vec;
  /** Velocities afterwards. The projectile came in along +x at speed 1. */
  projectile: Vec;
  target: Vec;
  /** Directions from +x in degrees, anticlockwise positive; null if at rest. */
  projectileAngle: number | null;
  targetAngle: number | null;
  /** Angle between the two outgoing directions, degrees; null if either rests. */
  opening: number | null;
}

const STILL = 1e-9;
const degrees = (v: Vec) =>
  Math.hypot(v.x, v.y) < STILL ? null : (Math.atan2(v.y, v.x) * 180) / Math.PI;

/**
 * Two smooth discs. `offset` is the impact parameter divided by the sum of the
 * radii: 0 is head-on, 1 just touches. The projectile passes above the target
 * centre, so it is thrown up and the target down. The push acts only along
 * the line of centres.
 */
export function glancingOutcome(ratio: number, offset: number): GlancingOutcome {
  const cos = Math.sqrt(Math.max(0, 1 - offset * offset));
  const normal = { x: cos, y: -offset };
  // Along the line of centres the collision is a head-on one.
  const along = headOnOutcome(ratio).target * cos;
  const target = { x: along * normal.x, y: along * normal.y };
  const projectile = { x: 1 - ratio * target.x, y: -ratio * target.y };
  const projectileAngle = degrees(projectile);
  const targetAngle = degrees(target);
  return {
    normal,
    projectile,
    target,
    projectileAngle,
    targetAngle,
    opening:
      projectileAngle === null || targetAngle === null
        ? null
        : Math.abs(projectileAngle - targetAngle),
  };
}

/** Largest share of its energy a neutron can lose in one hit on a nucleus of mass number A. */
export function maxNeutronLoss(A: number): number {
  return headOnOutcome(A).share;
}

/**
 * Average logarithmic energy decrement ξ: the mean of ln(E before / E after)
 * for elastic scattering that is isotropic in the centre-of-mass frame.
 */
export function logEnergyDecrement(A: number): number {
  const alpha = ((A - 1) / (A + 1)) ** 2;
  return alpha === 0 ? 1 : 1 + (alpha * Math.log(alpha)) / (1 - alpha);
}

/** Mean number of hits to slow a neutron from `from` to `to` (same unit), ln(from/to)/ξ. */
export function collisionsToSlow(A: number, from = 2e6, to = 0.025): number {
  return Math.log(from / to) / logEnergyDecrement(A);
}
