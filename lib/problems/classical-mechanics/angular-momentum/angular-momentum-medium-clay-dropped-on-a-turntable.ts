/**
 * MEDIUM — A mass sticks to a spinning turntable.
 *
 * Steps:
 *   1. I_2 = I_d + m r²
 *   2. ω_2 = I_d ω_1 / I_2
 */

import { rigidAngularMomentum, skaterOmega } from "@/lib/physics/angular";

export const inputs: Record<string, { value: number; units: string }> = {
  I_d: { value: 0.5, units: "kg·m²" },
  omega_1: { value: 6, units: "rad/s" },
  m: { value: 0.4, units: "kg" },
  r: { value: 0.5, units: "m" },
};

export function solve(): Record<string, number> {
  const { I_d, omega_1, m, r } = { I_d: inputs.I_d.value, omega_1: inputs.omega_1.value, m: inputs.m.value, r: inputs.r.value };
  const I_2 = I_d + m * r * r;
  const omega_2 = skaterOmega(I_2, rigidAngularMomentum(I_d, omega_1));
  return { I_2, omega_2 };
}
