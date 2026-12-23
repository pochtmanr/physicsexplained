/**
 * CHALLENGE — The starting width that gives the narrowest packet later.
 *
 * σ² = σ₀² + (ħt/2mσ₀)² is least when the two terms are equal.
 *
 * Steps:
 *   1. sigma_0: √(ħt/2m)
 *   2. sigma_t: √2 σ₀ = √(ħt/m)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  t: { value: 1, units: "ns" },
  hbar: { value: 1.055e-34, units: "J·s" },
  m: { value: 9.109e-31, units: "kg" },
};

export function solve(): Record<string, number> {
  const t = inputs.t.value * 1e-9;
  const sigma0 = Math.sqrt((inputs.hbar.value * t) / (2 * inputs.m.value));
  const sigmaT = Math.hypot(sigma0, (inputs.hbar.value * t) / (2 * inputs.m.value * sigma0));
  return { sigma_0: sigma0 * 1e6, sigma_t: sigmaT * 1e6 };
}
