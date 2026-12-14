/**
 * A body braked by a constant force. Its momentum fixes how long the force
 * must act, its kinetic energy how far.
 */

export interface Mover {
  /** kg */
  mass: number;
  /** m/s */
  speed: number;
}

/** kg·m/s */
export const momentumOf = ({ mass, speed }: Mover): number => mass * speed;

/** J */
export const kineticEnergyOf = ({ mass, speed }: Mover): number => (mass * speed * speed) / 2;

/** Time to rest, s: p = F·t. */
export const stoppingTime = (m: Mover, force: number): number => momentumOf(m) / force;

/** Distance to rest, m: K = F·d. */
export const stoppingDistance = (m: Mover, force: number): number => kineticEnergyOf(m) / force;

/** Speed and distance covered at time t, the body staying at rest once stopped. */
export function brakingAt(t: number, m: Mover, force: number): { speed: number; distance: number } {
  const time = Math.min(Math.max(t, 0), stoppingTime(m, force));
  const deceleration = force / m.mass;
  return {
    speed: Math.max(0, m.speed - deceleration * time),
    distance: m.speed * time - (deceleration * time * time) / 2,
  };
}

/** Speed that gives a body of this mass the same momentum or kinetic energy as `other`. */
export function matchedSpeed(mass: number, other: Mover, by: "momentum" | "energy"): number {
  return by === "momentum" ? momentumOf(other) / mass : other.speed * Math.sqrt(other.mass / mass);
}
