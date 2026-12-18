/**
 * CHALLENGE — A cyclic coordinate and its conserved momentum.
 *
 * Steps:
 *   1. p_θ = m r_1² ω_1
 *   2. ω_2 = ω_1 r_1² / r_2²
 *   3. E = ½ m r_1² ω_1² + ½ k r_1²
 *   4. ṙ at r_2 from the energy
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.5, units: "kg" },
  k: { value: 8, units: "N/m" },
  r_1: { value: 0.6, units: "m" },
  omega_1: { value: 2, units: "rad/s" },
  r_2: { value: 0.4, units: "m" },
};

export function solve(): Record<string, number> {
  const { m, k, r_1, omega_1, r_2 } = { m: inputs.m.value, k: inputs.k.value, r_1: inputs.r_1.value, omega_1: inputs.omega_1.value, r_2: inputs.r_2.value };
  // θ is absent from the Lagrangian, so p_θ = m r² θ̇ is conserved.
  const p_a = m * r_1 ** 2 * omega_1;
  const omega_2 = p_a / (m * r_2 ** 2);
  // t is absent as well. At r_1 the radial speed is zero.
  const E = 0.5 * m * (r_1 * omega_1) ** 2 + 0.5 * k * r_1 ** 2;
  const angular = 0.5 * m * (r_2 * omega_2) ** 2;
  const spring = 0.5 * k * r_2 ** 2;
  const v_r = Math.sqrt((2 * (E - angular - spring)) / m);
  return { p_a, omega_2, E, v_r };
}
