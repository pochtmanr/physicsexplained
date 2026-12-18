/**
 * HARD — Spin-up of a skater and the work it takes.
 *
 * Steps:
 *   1. ω_2 = I_1 ω_1 / I_2
 *   2. KE_1 = ½ I_1 ω_1²
 *   3. W = L² / (2 I_2) − KE_1
 */

import { rigidAngularMomentum, rotationalKE, skaterOmega } from "@/lib/physics/angular";

export const inputs: Record<string, { value: number; units: string }> = {
  I_1: { value: 3, units: "kg·m²" },
  omega_1: { value: 4, units: "rad/s" },
  I_2: { value: 1.2, units: "kg·m²" },
};

export function solve(): Record<string, number> {
  const { I_1, omega_1, I_2 } = { I_1: inputs.I_1.value, omega_1: inputs.omega_1.value, I_2: inputs.I_2.value };
  const L = rigidAngularMomentum(I_1, omega_1);
  const omega_2 = skaterOmega(I_2, L);
  const KE_1 = rotationalKE(I_1, omega_1);
  const W = rotationalKE(I_2, omega_2) - KE_1;
  return { omega_2, KE_1, W };
}
