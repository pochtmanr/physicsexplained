import { g_SI } from "./constants";
import { completeEllipticK } from "./elliptic";

/**
 * Small-angle pendulum. Assumes sin(theta) ≈ theta.
 * Solution: theta(t) = theta0 * cos(omega * t), omega = sqrt(g/L).
 */

export interface SmallAngleInput {
  /** Time in seconds */
  t: number;
  /** Initial amplitude in radians (should be < ~0.3 for the approximation to hold) */
  theta0: number;
  /** Pendulum length in meters */
  L: number;
  /** Optional gravity override in m/s^2 (defaults to standard gravity) */
  g?: number;
}

export function smallAngleOmega(L: number, g: number = g_SI): number {
  return Math.sqrt(g / L);
}

export function smallAnglePeriod(L: number, g: number = g_SI): number {
  return 2 * Math.PI * Math.sqrt(L / g);
}

export function smallAngleTheta({
  t,
  theta0,
  L,
  g = g_SI,
}: SmallAngleInput): number {
  const omega = smallAngleOmega(L, g);
  return theta0 * Math.cos(omega * t);
}

export function smallAngleThetaDot({
  t,
  theta0,
  L,
  g = g_SI,
}: SmallAngleInput): number {
  const omega = smallAngleOmega(L, g);
  return -theta0 * omega * Math.sin(omega * t);
}

import { integrate } from "./ode";

export interface LargeAngleInput {
  /** Initial amplitude in radians */
  theta0: number;
  /** Pendulum length in meters */
  L: number;
  /** Integration horizon in seconds */
  tEnd: number;
  /** Number of samples to return */
  nSamples: number;
  /** Optional gravity override */
  g?: number;
}

export interface PendulumSample {
  t: number;
  theta: number;
  thetaDot: number;
}

/**
 * Integrate the full nonlinear pendulum equation theta'' = -(g/L) sin(theta)
 * starting from rest at theta0. Uses odex.
 */
export function largeAngleSolve(input: LargeAngleInput): PendulumSample[] {
  const { theta0, L, tEnd, nSamples, g = g_SI } = input;
  const omega2 = g / L;

  const samples = integrate({
    y0: [theta0, 0],
    rhs: (_t, y) => [y[1]!, -omega2 * Math.sin(y[0]!)],
    tEnd,
    nSamples,
  });

  return samples.map((s) => ({
    t: s.t,
    theta: s.y[0]!,
    thetaDot: s.y[1]!,
  }));
}

/**
 * Exact period of a simple pendulum at amplitude theta0 using the
 * elliptic-integral formula: T = 4 * sqrt(L/g) * K(sin(theta0 / 2)).
 */
export function exactLargeAnglePeriod(
  theta0: number,
  L: number,
  g: number = g_SI,
): number {
  const k = Math.sin(theta0 / 2);
  return 4 * Math.sqrt(L / g) * completeEllipticK(k);
}

/** Jacobi elliptic functions sn, cn, dn (modulus k, 0 ≤ k < 1), by descending AGM. */
function jacobi(u: number, k: number): { sn: number; cn: number; dn: number } {
  const a = [1];
  const c = [k];
  let b = Math.sqrt(1 - k * k);
  while (Math.abs(c[c.length - 1]!) > 1e-15 && a.length < 16) {
    const prev = a[a.length - 1]!;
    a.push((prev + b) / 2);
    c.push((prev - b) / 2);
    b = Math.sqrt(prev * b);
  }
  const n = a.length - 1;
  let phi = 2 ** n * a[n]! * u;
  for (let i = n; i > 0; i--) {
    phi = (phi + Math.asin((c[i]! / a[i]!) * Math.sin(phi))) / 2;
  }
  const sn = Math.sin(phi);
  return { sn, cn: Math.cos(phi), dn: Math.sqrt(1 - k * k * sn * sn) };
}

export interface PendulumState {
  /** Angle from the vertical, in radians */
  theta: number;
  /** Angular velocity, in rad/s */
  thetaDot: number;
}

/**
 * Exact state at time t of a pendulum released from rest at theta0, for
 * |theta0| < π. A closed form, so it can be scrubbed to any time and does not
 * drift: sin(θ/2) = k·sn(K − ωt, k) with k = sin(θ₀/2).
 */
export function exactPendulumState({ t, theta0, L, g = g_SI }: SmallAngleInput): PendulumState {
  const k = Math.sin(theta0 / 2);
  if (k === 0) return { theta: 0, thetaDot: 0 };
  const m = Math.abs(k);
  const sign = Math.sign(k);
  const omega = Math.sqrt(g / L);
  const K = completeEllipticK(m);
  // Reduce to one period first, so late times keep full precision.
  const { sn, cn } = jacobi(K - ((omega * t) % (4 * K)), m);
  return {
    theta: sign * 2 * Math.asin(m * sn),
    thetaDot: -sign * 2 * omega * m * cn,
  };
}

export interface PendulumBodyInput extends PendulumState {
  /** Bob mass in kg */
  m: number;
  /** Pendulum length in meters */
  L: number;
  /** Optional gravity override */
  g?: number;
}

/** Tension in the string, in newtons: the pull along it plus the centripetal force. */
export function pendulumTension({ theta, thetaDot, m, L, g = g_SI }: PendulumBodyInput): number {
  return m * g * Math.cos(theta) + m * L * thetaDot * thetaDot;
}

/** Force along the arc, in newtons, positive towards positive theta. */
export function restoringForce(theta: number, m: number, g: number = g_SI): number {
  return -m * g * Math.sin(theta);
}

/** Kinetic and potential energy in joules; potential is zero at the lowest point. */
export function pendulumEnergy({ theta, thetaDot, m, L, g = g_SI }: PendulumBodyInput): {
  kinetic: number;
  potential: number;
  total: number;
} {
  const kinetic = 0.5 * m * (L * thetaDot) ** 2;
  const potential = m * g * L * (1 - Math.cos(theta));
  return { kinetic, potential, total: kinetic + potential };
}

/**
 * Cycloidal (Huygens) pendulum of length L, whose bob runs on a cycloid made
 * by a circle of radius L/4. The arc length from the lowest point obeys
 * s'' = −(g/L)·s exactly, so the period is 2π√(L/g) at every amplitude.
 */
export function cycloidalArcLength(s0: number, t: number, L: number, g: number = g_SI): number {
  return s0 * Math.cos(Math.sqrt(g / L) * t);
}

/**
 * Bob position at arc length s (|s| ≤ L) from the lowest point, measured from
 * the pivot: x to the right, y downwards, so the lowest point is (0, L).
 * `slope` is the angle of the path to the horizontal, which is also the angle
 * of the free part of the string to the vertical: s = L·sin(slope).
 */
export function cycloidalBob(s: number, L: number): { x: number; y: number; slope: number } {
  const R = L / 4;
  const slope = Math.asin(Math.max(-1, Math.min(1, s / L)));
  return {
    x: R * (2 * slope + Math.sin(2 * slope)),
    y: L - R * (1 - Math.cos(2 * slope)),
    slope,
  };
}

/**
 * Where the string leaves the cheek when its free part is at angle `slope`.
 * The cheeks are the two half-arches of the same cycloid that meet at the
 * pivot (0, 0); `slope` from −π/2 to π/2 traces both of them in full.
 */
export function cycloidalCheekPoint(slope: number, L: number): { x: number; y: number } {
  const R = L / 4;
  return {
    x: R * (2 * slope - Math.sin(2 * slope)),
    y: R * (1 - Math.cos(2 * slope)),
  };
}
