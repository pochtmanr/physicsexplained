/**
 * EASY — Warming a bottle of nitrogen.
 *
 * 2 mol of N₂ in a rigid bottle, from 290 K to 320 K.
 *
 * Steps:
 *   1. C_V = (f/2) R with f = 5
 *   2. Q = n C_V ΔT
 */

export const inputs: Record<string, { value: number; units: string }> = {
  n: { value: 2, units: "mol" },
  f: { value: 5, units: "" },
  R: { value: 8.314, units: "J/(mol·K)" },
  T_i: { value: 290, units: "K" },
  T_f: { value: 320, units: "K" },
};

export function solve(): Record<string, number> {
  const C_V = (inputs.f.value / 2) * inputs.R.value;
  return { C_V, Q: inputs.n.value * C_V * (inputs.T_f.value - inputs.T_i.value) };
}
