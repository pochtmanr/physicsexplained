/**
 * Turning with a constant angular acceleration, for two dictionary figures:
 * a flywheel that a motor spins up and then leaves alone or brakes, and the
 * acceleration of one point on the rim of a wheel that starts from rest.
 *
 * Pure functions, SI units (seconds, radians, metres).
 */

import { angularAcceleration } from "./angular";

/** What happens when the motor switches off. */
export type AfterMotor = "coast" | "brake";

export interface SpinState {
  /** Angular acceleration, rad/s². */
  alpha: number;
  /** Angular velocity, rad/s. */
  omega: number;
  /** Angle turned since the start, rad. */
  theta: number;
}

/**
 * A flywheel at rest gets a constant torque for `motorTime` seconds. Then it
 * coasts, or an equal and opposite torque brakes it, which takes the same
 * time again to stop it; after that it stays at rest.
 */
export function flywheelState(
  t: number,
  torque: number,
  inertia: number,
  motorTime: number,
  after: AfterMotor,
): SpinState {
  const alpha = angularAcceleration(torque, inertia);
  if (t < motorTime) {
    const at = Math.max(0, t);
    return { alpha, omega: alpha * at, theta: 0.5 * alpha * at * at };
  }
  const top = alpha * motorTime;
  const thetaTop = 0.5 * alpha * motorTime * motorTime;
  const since = t - motorTime;
  if (after === "coast") return { alpha: 0, omega: top, theta: thetaTop + top * since };
  if (since >= motorTime) return { alpha: 0, omega: 0, theta: 2 * thetaTop };
  return {
    alpha: -alpha,
    omega: top - alpha * since,
    theta: thetaTop + top * since - 0.5 * alpha * since * since,
  };
}

export interface RimAcceleration {
  /** Along the path: α·r. */
  tangential: number;
  /** Toward the axis: ω²·r. */
  centripetal: number;
  total: number;
  /** Angle between the total and the path, rad. */
  lean: number;
}

/**
 * Acceleration of a point at radius r after a wheel has turned through
 * `theta` from rest at constant `alpha`. Since ω² = 2αθ, the centripetal part
 * is 2θ times the tangential part, whatever α and r are: the two are equal
 * after half a radian.
 */
export function rimAcceleration(theta: number, alpha: number, r: number): RimAcceleration {
  const tangential = alpha * r;
  const centripetal = 2 * alpha * theta * r;
  return {
    tangential,
    centripetal,
    total: Math.hypot(tangential, centripetal),
    lean: Math.atan2(centripetal, tangential),
  };
}

/** Time to turn through `theta` from rest, seconds. */
export function timeToTurn(theta: number, alpha: number): number {
  return Math.sqrt((2 * theta) / alpha);
}

/**
 * Angular acceleration that goes with a slow change of period:
 * α = −2π·(dT/dt)/T². Used for the Earth and for pulsars.
 */
export function alphaFromPeriodChange(period: number, periodRate: number): number {
  return (-2 * Math.PI * periodRate) / (period * period);
}
