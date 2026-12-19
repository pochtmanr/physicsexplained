/**
 * EXAM — Sodium under a mercury line.
 *
 * The 253.7 nm ultraviolet line of a mercury lamp falls on sodium (work
 * function 2.75 eV) in a phototube whose collector is held 1.50 V below the
 * cathode. Check that electrons are emitted, then find the largest kinetic
 * energy, the fastest electron's speed as it leaves, and its speed when it
 * reaches the collector.
 *
 * Steps:
 *   1. λ₀ = hc/φ (emission if λ < λ₀)
 *   2. K_max = hc/λ − φ
 *   3. v_max = √(2K_max/m) (non-relativistic: K ≪ m c² = 511 keV)
 *   4. v_col = √(2(K_max − eU)/m)
 */

import { maxKineticEnergyEv } from "@/lib/physics/quantum/photoelectric";

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 253.7, units: "nm" },
  phi: { value: 2.75, units: "eV" },
  U: { value: 1.5, units: "V" },
  hc: { value: 1239.84, units: "eV·nm" },
  q_e: { value: 1.602e-19, units: "C" },
  m_e: { value: 9.109e-31, units: "kg" },
};

export function solve(): Record<string, number> {
  const hc = inputs.hc.value;
  const q = inputs.q_e.value;
  const m = inputs.m_e.value;
  const K_max = maxKineticEnergyEv(hc / inputs.lambda.value, inputs.phi.value);
  return {
    lambda_0: hc / inputs.phi.value,
    K_max,
    v_max: Math.sqrt((2 * K_max * q) / m),
    v_col: Math.sqrt((2 * (K_max - inputs.U.value) * q) / m),
  };
}
