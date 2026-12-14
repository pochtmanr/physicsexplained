import { EARTH_OMEGA, type Vec2 } from "@/lib/physics/rotating-frame";

/**
 * The Coriolis force in two settings: a ball rolled from the centre of a
 * turntable, and free horizontal motion on the Earth.
 *
 * Seen from above, x points right and y points up. A positive spin is
 * counter-clockwise, as the Earth turns seen from above the North Pole.
 */

/** Position after `t` of a ball rolled along +y from the centre, as marked on the table. */
export function turntablePosition(spin: number, speed: number, t: number): Vec2 {
  const d = speed * t;
  return { x: d * Math.sin(spin * t), y: d * Math.cos(spin * t) };
}

/** Velocity of the same ball, as measured on the table. */
export function turntableVelocity(spin: number, speed: number, t: number): Vec2 {
  const c = Math.cos(spin * t);
  const s = Math.sin(spin * t);
  return { x: speed * (s + spin * t * c), y: speed * (c - spin * t * s) };
}

export interface TurntableThrow {
  /** Time to reach the rim, s. */
  flightTime: number;
  /** Angle the table turns meanwhile, rad; positive is counter-clockwise. */
  turned: number;
  /** Coriolis acceleration at the start, 2Ωv, m/s². Positive is to the right. */
  coriolis: number;
  /** Distance along the rim from the target to the ball, m. Positive is to the right. */
  miss: number;
}

/** A ball rolled without friction from the centre at a target on the rim. */
export function turntableThrow(spin: number, speed: number, radius: number): TurntableThrow {
  const flightTime = radius / speed;
  const turned = spin * flightTime;
  return { flightTime, turned, coriolis: 2 * spin * speed, miss: radius * turned };
}

/** Coriolis parameter f = 2Ω sin(latitude), 1/s. Positive in the north. */
export function coriolisParameter(latitudeDeg: number): number {
  return 2 * EARTH_OMEGA * Math.sin((latitudeDeg * Math.PI) / 180);
}

/**
 * Horizontal Coriolis acceleration of something moving level over the ground,
 * m/s². Positive is to the right of the motion, negative to the left.
 */
export function horizontalCoriolis(latitudeDeg: number, speed: number): number {
  return coriolisParameter(latitudeDeg) * speed;
}

/**
 * Free level motion at a fixed latitude: how far ahead (y) and to the right
 * (x) it has come after `t` seconds, in m. The path is part of a circle.
 */
export function freeLevelPath(latitudeDeg: number, speed: number, t: number): Vec2 {
  const f = coriolisParameter(latitudeDeg);
  if (Math.abs(f * t) < 1e-9) return { x: 0, y: speed * t };
  return { x: (speed / f) * (1 - Math.cos(f * t)), y: (speed / f) * Math.sin(f * t) };
}

/** Hours for free level motion to run once round its circle. Infinite at the equator. */
export function inertiaCircleHours(latitudeDeg: number): number {
  const f = Math.abs(coriolisParameter(latitudeDeg));
  return f < 1e-12 ? Infinity : (2 * Math.PI) / f / 3600;
}
