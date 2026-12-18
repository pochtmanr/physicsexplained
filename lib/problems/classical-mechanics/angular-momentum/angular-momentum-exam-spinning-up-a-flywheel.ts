/**
 * EXAM — A steady torque spins up a flywheel.
 *
 * Steps:
 *   1. L = N t
 *   2. ω = L / I
 *   3. KE = L² / (2 I)
 */

import { rotationalKE, skaterOmega } from "@/lib/physics/angular";

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 10, units: "N·m" },
  t: { value: 6, units: "s" },
  I: { value: 2.5, units: "kg·m²" },
};

export function solve(): Record<string, number> {
  const { N, t, I } = { N: inputs.N.value, t: inputs.t.value, I: inputs.I.value };
  // A steady torque adds angular momentum at a steady rate.
  const L = N * t;
  const omega = skaterOmega(I, L);
  const KE = rotationalKE(I, omega);
  return { L, omega, KE };
}
