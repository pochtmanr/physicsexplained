/**
 * EXAM — Sodium in a flame.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  E: { value: 2.1, units: "eV" },
  T: { value: 2000, units: "K" },
  g_1: { value: 2, units: "" },
  g_2: { value: 6, units: "" },
  r: { value: 0.01, units: "" },
  k: { value: 8.617, units: "10⁻⁵ eV/K" },
};

export function solve(): Record<string, number> {
  const { E, T, g_1, g_2, r, k } = inputs;
  const w = 1e6 * Math.exp((-1e5 * E.value) / (k.value * T.value));
  const q = (w * g_2.value) / g_1.value;
  const T_r = (1e5 * E.value) / (k.value * Math.log(g_2.value / (g_1.value * r.value)));
  return { w, q, T_r };
}
