/**
 * CHALLENGE — Drift against wandering.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  F: { value: 2, units: "fN" },
  v: { value: 0.15, units: "µm/s" },
  T: { value: 298, units: "K" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
};

export function solve(): Record<string, number> {
  const { F, v, T, k } = inputs;
  const mobility = (v.value * 1e-6) / (F.value * 1e-15);
  const D = mobility * k.value * 1e-23 * T.value;
  // The formula step is compared in the units of the inputs: fN, µm/s, K, 10⁻²³ J/K.
  const D_formula = (v.value * k.value * T.value) / F.value;
  return { D_formula, D: D * 1e13, t: (2 * D) / (v.value * 1e-6) ** 2 };
}
