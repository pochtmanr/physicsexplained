/**
 * EXAM — Heat that flows back.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Q: { value: 1e-18, units: "J" },
  T_h: { value: 310, units: "K" },
  T_c: { value: 300, units: "K" },
  k_B: { value: 1.381e-23, units: "J/K" },
};

export function solve(): Record<string, number> {
  const { Q, T_h, T_c, k_B } = inputs;
  const DS_c = Q.value / (k_B.value * T_c.value);
  const DS_h = -Q.value / (k_B.value * T_h.value);
  const ratio = Math.exp((Q.value / k_B.value) * (1 / T_c.value - 1 / T_h.value));
  return { DS_c, DS_h, ratio };
}
