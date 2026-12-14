/**
 * Bringing a moving body to rest with a push of half-sine shape, the usual
 * model of a short impact: F(t) = F₀ sin(πt/T) for 0 ≤ t ≤ T.
 *
 * The area under the pulse is the momentum it takes away, so F₀ = πmv/(2T).
 * Forces are given as positive sizes; they point against the motion.
 */

export interface Stop {
  /** kg */
  mass: number;
  /** Speed at first contact, m/s. */
  speed: number;
  /** Time from first contact to rest, s. */
  duration: number;
}

/** Momentum to be removed, kg·m/s. Equal to the impulse, N·s. */
export const stopImpulse = ({ mass, speed }: Stop): number => mass * speed;

/** Average force over the stop, N. */
export const meanForce = (s: Stop): number => stopImpulse(s) / s.duration;

/** Largest force during the stop, N: π/2 times the average. */
export const peakForce = (s: Stop): number => (Math.PI / 2) * meanForce(s);

/** Size of the net force at time t, N. */
export function forceAt(t: number, s: Stop): number {
  if (t <= 0 || t >= s.duration) return 0;
  return peakForce(s) * Math.sin((Math.PI * t) / s.duration);
}

/** Momentum still left at time t, kg·m/s. */
export function momentumLeft(t: number, s: Stop): number {
  const p = stopImpulse(s);
  if (t <= 0) return p;
  if (t >= s.duration) return 0;
  return (p * (1 + Math.cos((Math.PI * t) / s.duration))) / 2;
}

/** Distance covered while stopping, m. The pulse is symmetric: half of v·T. */
export const stopDistance = (s: Stop): number => (s.speed * s.duration) / 2;
