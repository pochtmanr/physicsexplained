/**
 * EXAM — Sizing a nanoparticle.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  r2: { value: 9.8, units: "µm²" },
  t: { value: 0.5, units: "s" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
  T: { value: 298, units: "K" },
  eta: { value: 0.89, units: "mPa·s" },
  n: { value: 400, units: "" },
};

export function solve(): Record<string, number> {
  const { r2, t, k, T, eta, n } = inputs;
  const D = r2.value / (4 * t.value);
  const r = (k.value * 1e-23 * T.value) / (6 * Math.PI * eta.value * 1e-3 * D * 1e-12);
  return { D, r: r * 1e9, dr: (r * 1e9) / Math.sqrt(n.value) };
}
