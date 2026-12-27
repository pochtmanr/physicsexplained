/**
 * CHALLENGE — Why only hydrogen stops turning.
 *
 * Rotational temperatures of H₂ and N₂ from mass and bond length.
 *
 * Steps:
 *   1. I = m d² / 2
 *   2. θ_rot = ħ² / (2 I k) for H₂
 *   3. the same for N₂
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m_H: { value: 1.674, units: "10⁻²⁷ kg" },
  d_H: { value: 75.1, units: "pm" },
  m_N: { value: 23.25, units: "10⁻²⁷ kg" },
  d_N: { value: 110, units: "pm" },
  hbar: { value: 1.0546, units: "10⁻³⁴ J·s" },
  k: { value: 1.3806, units: "10⁻²³ J/K" },
};

export function solve(): Record<string, number> {
  const hbar = inputs.hbar.value * 1e-34;
  const k = inputs.k.value * 1e-23;
  const inertia = (m: number, d: number) => (m * 1e-27 * (d * 1e-12) ** 2) / 2;
  const theta = (I: number) => (hbar * hbar) / (2 * I * k);
  const I_H = inertia(inputs.m_H.value, inputs.d_H.value);
  return {
    I_H: I_H * 1e48,
    theta_H: theta(I_H),
    theta_N: theta(inertia(inputs.m_N.value, inputs.d_N.value)),
  };
}
