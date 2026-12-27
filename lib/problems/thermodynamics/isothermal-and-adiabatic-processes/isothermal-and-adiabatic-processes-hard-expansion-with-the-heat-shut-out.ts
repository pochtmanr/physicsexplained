/**
 * HARD — Expansion with the heat shut out.
 *
 * One mole of nitrogen at 300 K expands from 10 L to 25 L in an insulated cylinder.
 *
 * Steps:
 *   1. T_2: T₁ (V₁/V₂)^(γ − 1)
 *   2. W_ad: n R/(γ − 1) (T₁ − T₂)
 *   3. ratio: W_ad / [nRT₁ ln(V₂/V₁)]
 */

export const inputs: Record<string, { value: number; units: string }> = {
  n: { value: 1, units: "mol" },
  T_1: { value: 300, units: "K" },
  V_1: { value: 10, units: "L" },
  V_2: { value: 25, units: "L" },
  gamma: { value: 1.4, units: "" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const { n, T_1, V_1, V_2, gamma, R } = inputs;
  const T_2 = T_1.value * (V_1.value / V_2.value) ** (gamma.value - 1);
  const W_ad = ((n.value * R.value) / (gamma.value - 1)) * (T_1.value - T_2);
  const ratio = W_ad / (n.value * R.value * T_1.value * Math.log(V_2.value / V_1.value));
  return { T_2, W_ad, ratio };
}
