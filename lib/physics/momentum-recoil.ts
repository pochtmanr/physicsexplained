/**
 * Two carts that travel together until a spring between them is released.
 * Velocities are along one line, positive to the right; A is on the left.
 */

export interface RecoilSetup {
  /** kg */
  massA: number;
  massB: number;
  /** Common velocity before the release, m/s. */
  velocity: number;
  /** Energy stored in the spring, J. All of it becomes motion. */
  springEnergy: number;
}

export interface PairState {
  vA: number;
  vB: number;
  /** kg·m/s */
  pA: number;
  pB: number;
  total: number;
  /** J */
  kA: number;
  kB: number;
}

function pairState(massA: number, vA: number, massB: number, vB: number): PairState {
  const pA = massA * vA;
  const pB = massB * vB;
  return { vA, vB, pA, pB, total: pA + pB, kA: (pA * vA) / 2, kB: (pB * vB) / 2 };
}

export const beforeRelease = (s: RecoilSetup): PairState =>
  pairState(s.massA, s.velocity, s.massB, s.velocity);

/**
 * In the frame of the centre of mass the spring energy is p²/2μ, with μ the
 * reduced mass, so each cart gets a push of size √(2μE).
 */
export function afterRelease(s: RecoilSetup): PairState {
  const reduced = (s.massA * s.massB) / (s.massA + s.massB);
  const push = Math.sqrt(2 * reduced * s.springEnergy);
  return pairState(s.massA, s.velocity - push / s.massA, s.massB, s.velocity + push / s.massB);
}
