import { g_SI } from "@/lib/physics/constants";
import { verticalSpin } from "@/lib/physics/earth-rotation";

/**
 * The same thing described from two frames of reference: a free ball in a
 * train, a lamp in an accelerating carriage, water in a spinning beaker, and
 * the floor under a pendulum carried round the Earth's axis.
 */

// ── A free ball in a carriage ──────────────────────────────────────────────

export interface FreeBallInTrain {
  /** Speed of the train at the start, m/s. */
  train: number;
  /** Steady acceleration of the train, m/s². */
  acceleration: number;
  /** Speed of the ball over the carriage floor at the start, m/s. */
  roll: number;
}

/** How far the train has moved along the track after `t` seconds, m. */
export function trainTravel(p: FreeBallInTrain, t: number): number {
  return p.train * t + 0.5 * p.acceleration * t * t;
}

/** How far the ball has moved along the track, m. No force acts on it, so its speed is constant. */
export function ballTravelOnTrack(p: FreeBallInTrain, t: number): number {
  return (p.train + p.roll) * t;
}

/** How far the ball has moved over the carriage floor, m. */
export function ballTravelInCarriage(p: FreeBallInTrain, t: number): number {
  return ballTravelOnTrack(p, t) - trainTravel(p, t);
}

/** Speed of the ball over the carriage floor, m/s. */
export function ballSpeedInCarriage(p: FreeBallInTrain, t: number): number {
  return p.roll - p.acceleration * t;
}

// ── A lamp hanging in an accelerating carriage ─────────────────────────────

export interface HangingLamp {
  /** Angle between the cord and the vertical, degrees. */
  tilt: number;
  /** Weight, N. */
  weight: number;
  /** Fictitious force −ma: its size, N. It points against the acceleration. */
  fictitious: number;
  /** Tension in the cord, N. */
  tension: number;
  /** Weight felt in the carriage divided by the weight at rest. */
  apparent: number;
}

/** A lamp of `mass` hanging at rest in a carriage with level acceleration `a` (0 or more). */
export function hangingLamp(mass: number, a: number, g = g_SI): HangingLamp {
  const felt = Math.hypot(g, a);
  return {
    tilt: (Math.atan2(a, g) * 180) / Math.PI,
    weight: mass * g,
    fictitious: mass * a,
    tension: mass * felt,
    apparent: felt / g,
  };
}

// ── Water in a spinning beaker ─────────────────────────────────────────────

/** Turns per minute to rad/s. */
export const rpmToRadPerSecond = (rpm: number) => (rpm * 2 * Math.PI) / 60;

/** How much higher the surface stands at distance `r` from the axis than on it, m: Ω²r²/2g. */
export function spinningSurfaceRise(spin: number, r: number, g = g_SI): number {
  return (spin * spin * r * r) / (2 * g);
}

/**
 * Height of the surface above the bottom, m, at distance `r` from the axis of
 * a round beaker of radius `radius` that held water to `depth` at rest. The
 * amount of water does not change, so the middle sinks by half the rise at the wall.
 * Holds while the middle stays wet and nothing spills.
 */
export function spinningSurfaceHeight(
  spin: number,
  r: number,
  radius: number,
  depth: number,
  g = g_SI,
): number {
  return depth - spinningSurfaceRise(spin, radius, g) / 2 + spinningSurfaceRise(spin, r, g);
}

/** Slope of the surface against the level at distance `r`, degrees: tan = Ω²r/g. */
export function spinningSurfaceSlope(spin: number, r: number, g = g_SI): number {
  return (Math.atan((spin * spin * r) / g) * 180) / Math.PI;
}

/** Focal length of the mirror that a spinning liquid makes, m: g/2Ω². */
export function liquidMirrorFocalLength(spin: number, g = g_SI): number {
  return g / (2 * spin * spin);
}

// ── The cone that touches the Earth along a circle of latitude ─────────────

/**
 * Opening angle, in degrees, of the flat sector made by cutting the cone that
 * touches the globe along a circle of latitude: 360° sin(latitude).
 */
export function tangentConeSector(latitudeDeg: number): number {
  return 360 * Math.sin((latitudeDeg * Math.PI) / 180);
}

/** The angle swept on that sector, in degrees, `hours` after the start. */
export function coneAngleSwept(latitudeDeg: number, hours: number): number {
  return ((verticalSpin(latitudeDeg) * hours * 3600) * 180) / Math.PI;
}
