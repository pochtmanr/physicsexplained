/**
 * Motion of an undamped simple harmonic oscillator, x″ = −ω²x, let go from
 * rest at x = A when t = 0. Any consistent units: the speed and acceleration
 * come out per second and per second squared in the unit of `amplitude`.
 */
export interface ShmState {
  x: number;
  v: number;
  a: number;
}

/** Angular frequency of a mass (kg) on a spring of stiffness k (N/m), rad/s. */
export function springOmega(mass: number, stiffness: number): number {
  return Math.sqrt(stiffness / mass);
}

/** Time for one full cycle at angular frequency `omega`, s. */
export function shmPeriod(omega: number): number {
  return (2 * Math.PI) / omega;
}

/** Position, velocity and acceleration at time `t`. */
export function shmState(t: number, amplitude: number, omega: number): ShmState {
  const x = amplitude * Math.cos(omega * t);
  return { x, v: -amplitude * omega * Math.sin(omega * t), a: -omega * omega * x };
}

/** Times up to `tMax` at which the oscillator passes through the middle. */
export function middleCrossings(period: number, tMax: number): number[] {
  const times: number[] = [];
  for (let t = period / 4; t <= tMax; t += period / 2) times.push(t);
  return times;
}
