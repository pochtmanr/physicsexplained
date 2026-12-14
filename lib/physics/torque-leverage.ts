/**
 * Torque of a force on a wrench, and the torque and power curves of a petrol
 * engine and an electric motor. SI units; angles in radians.
 */

/**
 * Torque in N·m of a force F applied at distance r from the axis, at angle θ
 * from the outward direction of the handle. Positive is counter-clockwise.
 */
export function leverTorque(r: number, force: number, theta: number): number {
  return r * force * Math.sin(theta);
}

/** Perpendicular distance from the axis to the line of the force, m. */
export function leverArm(r: number, theta: number): number {
  return r * Math.abs(Math.sin(theta));
}

/** Part of the force across the handle, N: the part that turns it. */
export function forceAcross(force: number, theta: number): number {
  return force * Math.sin(theta);
}

/**
 * Foot of the perpendicular from the axis (the origin) to the line of the
 * force. The handle lies along +x and y points up.
 */
export function leverArmFoot(r: number, theta: number): { x: number; y: number } {
  const s = Math.sin(theta);
  return { x: r * s * s, y: -r * s * Math.cos(theta) };
}

/** Angular velocity in rad/s from turns per minute. */
export function radPerSecond(rpm: number): number {
  return (rpm * 2 * Math.PI) / 60;
}

/** Power in W delivered by a torque at a given number of turns per minute. */
export function shaftPower(torque: number, rpm: number): number {
  return torque * radPerSecond(rpm);
}

/** Torque in N·m that carries a power in W at a given number of turns per minute. */
export function torqueFromPower(power: number, rpm: number): number {
  return power / radPerSecond(rpm);
}

export type MotorKind = "petrol" | "electric";

/** Speeds a motor can run at under its own power, turns per minute. */
export const MOTOR_RANGE: Record<MotorKind, { min: number; max: number }> = {
  petrol: { min: 800, max: 6500 },
  electric: { min: 0, max: 16000 },
};

/**
 * Volkswagen's figures for the 1.5 TSI petrol engine of the 2017 Golf:
 * 250 N·m from 1500 to 3500 rpm and 110 kW from 5000 to 6000 rpm. The parts
 * in between, below and above are sketched with straight lines.
 */
const PETROL_POINTS: readonly (readonly [number, number])[] = [
  [800, 130],
  [1500, 250],
  [3500, 250],
  [5000, torqueFromPower(110_000, 5000)],
];
const PETROL_POWER = 110_000;

/** The APP 310 motor of the Volkswagen ID.3: 310 N·m and 150 kW at most. */
const ELECTRIC_TORQUE = 310;
const ELECTRIC_POWER = 150_000;
/** Speed at which the electric motor reaches its power limit, about 4620 rpm. */
export const ELECTRIC_CORNER = (ELECTRIC_POWER / ELECTRIC_TORQUE) * (30 / Math.PI);

/** Full-throttle torque in N·m. The speed is held inside the motor's range. */
export function motorTorque(kind: MotorKind, rpm: number): number {
  const { min, max } = MOTOR_RANGE[kind];
  const n = Math.min(max, Math.max(min, rpm));
  if (kind === "electric") {
    return n <= ELECTRIC_CORNER ? ELECTRIC_TORQUE : torqueFromPower(ELECTRIC_POWER, n);
  }
  for (let i = 1; i < PETROL_POINTS.length; i++) {
    const [n0, t0] = PETROL_POINTS[i - 1]!;
    const [n1, t1] = PETROL_POINTS[i]!;
    if (n <= n1) return t0 + ((t1 - t0) * (n - n0)) / (n1 - n0);
  }
  // Level power to 6000 rpm, then 15 kW less by 6500 rpm.
  const power = n <= 6000 ? PETROL_POWER : PETROL_POWER - 30 * (n - 6000);
  return torqueFromPower(power, n);
}
