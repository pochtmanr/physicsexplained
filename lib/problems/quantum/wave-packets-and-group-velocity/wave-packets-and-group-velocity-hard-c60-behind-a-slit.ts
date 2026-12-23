/**
 * HARD — A C₆₀ wave widening behind one slit of a grating.
 *
 * Steps:
 *   1. dv: Δv = ħ/(2Mσ₀)
 *   2. t: L/v
 *   3. sigma: √(σ₀² + (Δv t)²)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  sigma_0: { value: 15.9, units: "nm" },
  M: { value: 1.196e-24, units: "kg" },
  v: { value: 200, units: "m/s" },
  L: { value: 1.2, units: "m" },
  hbar: { value: 1.055e-34, units: "J·s" },
};

export function solve(): Record<string, number> {
  const sigma0 = inputs.sigma_0.value * 1e-9;
  const dv = inputs.hbar.value / (2 * inputs.M.value * sigma0);
  const t = inputs.L.value / inputs.v.value;
  return { dv: dv * 1e3, t: t * 1e3, sigma: Math.hypot(sigma0, dv * t) * 1e6 };
}
