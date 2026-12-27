/**
 * EASY — A grain for half a minute.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  k: { value: 1.381, units: "10⁻²³ J/K" },
  T: { value: 293, units: "K" },
  eta: { value: 1, units: "mPa·s" },
  r: { value: 0.5, units: "µm" },
  t: { value: 30, units: "s" },
};

export function solve(): Record<string, number> {
  const { k, T, eta, r, t } = inputs;
  const D = (k.value * 1e-23 * T.value) / (6 * Math.PI * eta.value * 1e-3 * r.value * 1e-6);
  return { D: D * 1e13, x: Math.sqrt(2 * D * t.value) * 1e6 };
}
