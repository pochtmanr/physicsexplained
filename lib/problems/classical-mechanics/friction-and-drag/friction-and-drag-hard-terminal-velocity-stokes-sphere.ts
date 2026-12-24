/**
 * HARD — Terminal velocity of a small sphere in Stokes (linear) drag.
 *
 * A cloud droplet of radius r = 10 µm and mass m = 4.19 × 10⁻¹² kg falls
 * through air (dynamic viscosity η = 1.81 × 10⁻⁵ Pa·s; Re ≈ 0.02). Find:
 *   1. The linear drag coefficient b = 6πηr   (Stokes' law)
 *   2. The terminal velocity v_t = mg / b
 *   3. The time constant τ = m / b            (time to reach 63 % of v_t)
 *
 * Steps:
 *   1. b    = 6 * pi * eta * r
 *   2. v_t  = m * g / b
 *   3. tau  = m / b
 *
 * Uses stokesDrag() and terminalVelocityLinear() from friction.ts.
 */

import { G, stokesDrag, terminalVelocityLinear } from "@/lib/physics/friction";

export const inputs: Record<string, { value: number; units: string }> = {
  r:   { value: 1e-5,  units: "m" },
  eta: { value: 1.81e-5,  units: "Pa·s" },
  m:   { value: 4.19e-12, units: "kg" },
  g:   { value: G,      units: "m/s²" },
};

export function solve(): Record<string, number> {
  const r   = inputs.r.value;
  const eta = inputs.eta.value;
  const m   = inputs.m.value;
  const g   = inputs.g.value;

  // Step 1: Stokes drag coefficient b = 6πηr
  // stokesDrag gives F = b*v, so b = stokesDrag(1, r, eta) at unit velocity
  const b = stokesDrag(1, r, eta); // = 6π η r · 1

  // Step 2: terminal velocity (linear drag)
  const v_t = terminalVelocityLinear(m, b, g);

  // Step 3: time constant for exponential approach to v_t
  const tau = m / b;

  return { b, v_t, tau };
}
