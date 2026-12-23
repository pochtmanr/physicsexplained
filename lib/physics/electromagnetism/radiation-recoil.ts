/**
 * The Abraham–Lorentz equation at work, for the two figures of its dictionary
 * article. Times are in units chosen by the caller; `tau` is the recoil time
 * τ₀ = q²/(6πε₀mc³), 6.27 × 10⁻²⁴ s for the electron.
 *
 *     a(t) = F(t)/m + τ₀ · da/dt
 */

// ---- A charge on a spring -------------------------------------------------

export interface RingDown {
  /** Displacement as a share of the first one. */
  x: number;
  /** Velocity, in first displacements per unit of time. */
  v: number;
  /** Recoil force divided by the mass: −γv. */
  recoil: number;
  /** Height of the dashed envelope. */
  envelope: number;
  /** Energy left, as a share of the energy at the start. */
  energy: number;
}

/**
 * A charge on a spring, let go at x = 1 from rest. To first order in ω₀τ₀ the
 * recoil of the light it sends out is a drag −mγv with γ = ω₀²τ₀, so the
 * motion is that of a weakly damped oscillator. Exact for that drag.
 */
export function chargeRingDown(t: number, omega0: number, tau: number): RingDown {
  const gamma = omega0 * omega0 * tau;
  const omega = Math.sqrt(omega0 * omega0 - (gamma * gamma) / 4);
  const envelope = Math.exp((-gamma * t) / 2);
  const c = Math.cos(omega * t);
  const s = Math.sin(omega * t);
  const x = envelope * (c + (gamma / (2 * omega)) * s);
  const v = -envelope * ((omega0 * omega0) / omega) * s;
  return {
    x,
    v,
    recoil: -gamma * v,
    envelope,
    energy: x * x + (v * v) / (omega0 * omega0),
  };
}

/** Time in which the energy of the oscillator falls to 1/e: 1/(ω₀²τ₀). */
export function radiativeLifetime(omega0: number, tau: number): number {
  return 1 / (omega0 * omega0 * tau);
}

// ---- A push and three answers ---------------------------------------------

/** A push that rises evenly to 1 in `rise`, holds, and falls again from `fall` on. Time in units of τ₀. */
export interface Push {
  rise: number;
  fall: number;
}

export const PUSH_SOLUTIONS = ["fromRest", "noRunaway", "reduced"] as const;
/**
 * - `fromRest`: acceleration zero until the push starts; then it runs away.
 * - `noRunaway`: the one solution that stays finite; it starts too early.
 * - `reduced`: Landau–Lifshitz, a = F + τ₀ dF/dt.
 */
export type PushSolution = (typeof PUSH_SOLUTIONS)[number];

/** The push is a sum of four ramps, and the equation is linear. */
function sumOfRamps({ rise, fall }: Push, t: number, ramp: (s: number) => number): number {
  return (ramp(t) - ramp(t - rise) - ramp(t - fall) + ramp(t - fall - rise)) / rise;
}

export function pushForce(t: number, push: Push): number {
  return sumOfRamps(push, t, (s) => Math.max(0, s));
}

/** Acceleration × m / F₀ at time t. */
export function pushAcceleration(t: number, push: Push, solution: PushSolution): number {
  switch (solution) {
    case "fromRest":
      return sumOfRamps(push, t, (s) => (s > 0 ? s + 1 - Math.exp(s) : 0));
    case "noRunaway":
      return sumOfRamps(push, t, (s) => (s > 0 ? s + 1 : Math.exp(s)));
    case "reduced":
      return sumOfRamps(push, t, (s) => (s > 0 ? s + 1 : 0));
  }
}
