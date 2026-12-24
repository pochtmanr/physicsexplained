import { g_SI } from "@/lib/physics/constants";
import { type Vec2 } from "@/lib/physics/rotating-frame";

/**
 * Free motion on or in something that spins, described from inside it.
 * Seen from above (or along the axis), x points right and y points up, and a
 * positive spin is anticlockwise. No force acts on a body once it is let go,
 * so from outside it moves in a straight line at constant speed.
 */

/** `p` as marked on axes that have turned by `angle` (rad, anticlockwise). */
export function turnedAxes(p: Vec2, angle: number): Vec2 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: p.x * c + p.y * s, y: -p.x * s + p.y * c };
}

/** Velocity on the turning axes: v_rot = v − Ω × r, then turned with them. */
export function turningVelocity(spin: number, position: Vec2, velocity: Vec2, t: number): Vec2 {
  return turnedAxes(
    { x: velocity.x + spin * position.y, y: velocity.y - spin * position.x },
    spin * t,
  );
}

// ── A ball let go by someone riding a carousel ─────────────────────────────

/**
 * The ball `t` seconds after a rider at distance `r0` lets it go, from
 * outside. The x axis runs through the rider at the moment of release.
 */
export function releasedOutside(spin: number, r0: number, t: number): Vec2 {
  return { x: r0, y: spin * r0 * t };
}

/** The same ball as the riders see it: the rider stays at (r0, 0). */
export function releasedRiding(spin: number, r0: number, t: number): Vec2 {
  return turnedAxes(releasedOutside(spin, r0, t), spin * t);
}

/** Its velocity as the riders measure it. Zero at the moment of release. */
export function releasedRidingVelocity(spin: number, r0: number, t: number): Vec2 {
  return turningVelocity(spin, releasedOutside(spin, r0, t), { x: 0, y: spin * r0 }, t);
}

/** Time from release until the ball crosses a rim of radius `rim`, s. */
export function releasedReachesRim(spin: number, r0: number, rim: number): number {
  return Math.sqrt(rim * rim - r0 * r0) / (Math.abs(spin) * r0);
}

// ── A throw inside a spinning station ──────────────────────────────────────

/** Spin that makes the floor of a station of radius `radius` press like the ground does, rad/s. */
export function spinForWeight(radius: number, g = g_SI): number {
  return Math.sqrt(g / radius);
}

export interface StationThrow {
  /** Spin of the station, rad/s. */
  spin: number;
  /** Time in the air, s. */
  flightTime: number;
  /** Greatest height above the floor, m. */
  height: number;
  /** Where it lands, measured along the floor from the thrower, m. Positive is the way the floor moves. */
  miss: number;
}

/**
 * A ball thrown at `speed` straight towards the axis from the floor of a
 * station that spins for `g` at its floor. From outside it crosses a chord.
 */
export function stationThrow(radius: number, speed: number, g = g_SI): StationThrow {
  const spin = spinForWeight(radius, g);
  const rim = spin * radius;
  const flightTime = (2 * speed * radius) / (speed * speed + rim * rim);
  const height = radius * (1 - rim / Math.hypot(speed, rim));
  const miss = radius * (2 * Math.atan2(speed, rim) - spin * flightTime);
  return { spin, flightTime, height, miss };
}

/** The thrown ball from outside, measured from the axis. The thrower starts at (0, −radius). */
export function stationOutside(radius: number, speed: number, t: number, g = g_SI): Vec2 {
  return { x: spinForWeight(radius, g) * radius * t, y: -radius + speed * t };
}

/** The same ball for people in the station, who see the thrower stay at (0, −radius). */
export function stationInside(radius: number, speed: number, t: number, g = g_SI): Vec2 {
  return turnedAxes(stationOutside(radius, speed, t, g), spinForWeight(radius, g) * t);
}

/** Its velocity as people in the station measure it. */
export function stationInsideVelocity(radius: number, speed: number, t: number, g = g_SI): Vec2 {
  const spin = spinForWeight(radius, g);
  return turningVelocity(spin, stationOutside(radius, speed, t, g), { x: spin * radius, y: speed }, t);
}
