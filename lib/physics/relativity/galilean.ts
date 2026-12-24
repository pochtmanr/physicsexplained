/**
 * Galilean relativity: how one motion is described from two inertial frames.
 *
 *   x' = x − v t,   y' = y,   z' = z,   t' = t     (S' moves at +v along x of S)
 *
 * Velocities differ by the constant v, accelerations are equal, so F = m a
 * keeps its form. The rule is the limit of the Lorentz transformation for
 * speeds far below c. Applied to a wave of speed c it gives c − v along the
 * motion of the frame and c + v against it: right for sound in air, wrong for
 * light in empty space.
 */
import { SPEED_OF_LIGHT, g_SI } from "@/lib/physics/constants";
import type { Vec4 } from "@/lib/physics/relativity/types";

/**
 * Galilean boost along +x by velocity `v` (m/s).
 *
 * Acts on a single (t, x) event. Time is absolute, x shifts by `−v t`. The
 * y and z components are unchanged and are not part of the return type;
 * call {@link galileanBoost4} for the full 4-event flavour.
 */
export function galileanBoost(
  t: number,
  x: number,
  v: number,
): { t: number; x: number } {
  return { t, x: x - v * t };
}

/**
 * Galilean boost on a full Minkowski-style 4-event (ct, x, y, z).
 *
 * Galilean transforms leave time strictly absolute, so the first slot
 * (`ct`) is unchanged. The `c` argument is only needed to convert `ct → t`
 * before subtracting `v t` from x. Returned in the same `(ct, x, y, z)`
 * convention as the input for shape parity with `Vec4`.
 */
export function galileanBoost4(event: Vec4, v: number, c: number): Vec4 {
  const [ct, x, y, z] = event;
  const t = ct / c;
  return [ct, x - v * t, y, z] as const;
}

/**
 * Galilean velocity addition: u = u′ + v.
 *
 * `uFrame` is the velocity of a body inside a frame that itself moves at
 * `vFrame`; the sum is its velocity in the other frame. Both carry a sign.
 */
export function galileanVelocityAdd(uFrame: number, vFrame: number): number {
  return uFrame + vFrame;
}

/**
 * Speed of a wave in a frame that moves at +v along the direction in which
 * the wave travels, by the Galilean rule, if the wave has speed `c` in the
 * other frame. True for a wave in a medium at rest there (v ≪ speed of
 * light). For light in empty space experiment gives `c` instead.
 */
export function galileanWaveSpeed(c: number, v: number): number {
  return c - v;
}

/**
 * Velocity of a boat over the bank. Both velocities are positive downstream:
 * a boat that heads upstream has a negative `boatSpeed` (−5 + 3 = −2 m/s).
 */
export function boatOnRiverShoreSpeed(
  boatSpeed: number,
  currentSpeed: number,
): number {
  return galileanVelocityAdd(boatSpeed, currentSpeed);
}

/**
 * Back from the moving frame: x = x′ + v t, t = t′, where the primed frame
 * moves at +v. The same as a boost by −v.
 */
export function galileanBoostInverse(
  t: number,
  xPrimed: number,
  v: number,
): { t: number; x: number } {
  return { t, x: xPrimed + v * t };
}

/** Two boosts along one line, by v1 and then by v2, equal a single boost by v1 + v2. */
export function galileanBoostCompose(v1: number, v2: number): number {
  return v1 + v2;
}

/** The acceleration measured in any inertial frame is the same, whatever its velocity. */
export function galileanAccelerationTransform(aLab: number): number {
  return aLab;
}

/** Speeds of a wave sent along and against the motion of the frame, by the Galilean rule. */
export function galileanWaveSpeeds(c: number, v: number): { along: number; against: number } {
  return { along: galileanWaveSpeed(c, v), against: galileanWaveSpeed(c, -v) };
}

/**
 * Share by which the Galilean sum u′ + v is too large: the exact sum is
 * (u′ + v)/(1 + u′v/c²), so the excess is u′v/c² of it.
 */
export function galileanSumExcess(uFrame: number, vFrame: number): number {
  return (uFrame * vFrame) / (SPEED_OF_LIGHT * SPEED_OF_LIGHT);
}

// ── A stone dropped in the cabin of a ship ─────────────────────────────────

export interface CabinDrop {
  /** Height of the stone above the floor when it is let go, m. */
  height: number;
  /** Speed of the ship at that moment, m/s. */
  speed: number;
  /** Steady acceleration of the ship, m/s²; negative when it slows down. */
  acceleration: number;
}

/** Time the stone takes to reach the floor, s. The motion of the ship does not enter. */
export function cabinFallTime(d: CabinDrop, g = g_SI): number {
  return Math.sqrt((2 * d.height) / g);
}

/** Height of the stone above the floor after `t` seconds, m: the same in both frames. */
export function cabinStoneHeight(d: CabinDrop, t: number, g = g_SI): number {
  return Math.max(0, d.height - 0.5 * g * t * t);
}

/** Distance the ship has covered along the shore, m. */
export function cabinShipTravel(d: CabinDrop, t: number): number {
  return d.speed * t + 0.5 * d.acceleration * t * t;
}

/** Distance the stone has covered along the shore, m: nothing pushes it sideways, so it keeps the speed it had. */
export function cabinStoneTravel(d: CabinDrop, t: number): number {
  return d.speed * t;
}

/** Place of the stone in the cabin, m from the point under the hand; positive towards the bow. */
export function cabinStoneOffset(d: CabinDrop, t: number): number {
  return cabinStoneTravel(d, t) - cabinShipTravel(d, t);
}

/** Where the stone lands in the cabin, m from the point under the hand: −(a/g)h. */
export function cabinMiss(d: CabinDrop, g = g_SI): number {
  return -(d.acceleration / g) * d.height;
}

/** Angle between the vertical and a plumb line at rest in the cabin, degrees; positive when the bob hangs towards the stern. */
export function cabinPlumbTilt(d: CabinDrop, g = g_SI): number {
  return (Math.atan2(d.acceleration, g) * 180) / Math.PI;
}

// ── Momentum and collisions ────────────────────────────────────────────────

/** Total momentum in a frame moving at `v`, along one line: P′ = P − M v. */
export function momentumInMovingFrame(p: number, totalMass: number, v: number): number {
  return p - totalMass * v;
}

/**
 * Elastic collision along one line, by Huygens's method: step into the frame
 * in which the total momentum is zero, turn both velocities round, step back.
 */
export function elasticCollisionByFrame(
  m1: number,
  m2: number,
  u1: number,
  u2: number,
): { frame: number; v1: number; v2: number } {
  const frame = (m1 * u1 + m2 * u2) / (m1 + m2);
  return {
    frame,
    v1: galileanVelocityAdd(-(u1 - frame), frame),
    v2: galileanVelocityAdd(-(u2 - frame), frame),
  };
}

// ── A pendulum in a carriage ───────────────────────────────────────────────

/** Angle of a pendulum of `length` metres let go at `amplitude`, `t` seconds later. Small swings; same unit as `amplitude`. */
export function carriagePendulumAngle(amplitude: number, length: number, t: number, g = g_SI): number {
  return amplitude * Math.cos(Math.sqrt(g / length) * t);
}

/** Period of a small swing, s. */
export function carriagePendulumPeriod(length: number, g = g_SI): number {
  return 2 * Math.PI * Math.sqrt(length / g);
}
