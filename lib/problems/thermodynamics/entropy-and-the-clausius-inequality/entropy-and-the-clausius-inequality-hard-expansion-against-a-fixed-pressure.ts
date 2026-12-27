/**
 * HARD — Expansion against a fixed pressure.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  n: { value: 1, units: "mol" },
  T: { value: 300, units: "K" },
  V_1: { value: 10, units: "L" },
  V_2: { value: 25, units: "L" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const { n, T, V_1, V_2, R } = inputs;
  const DS_gas = n.value * R.value * Math.log(V_2.value / V_1.value);
  const Q = ((n.value * R.value * T.value) / V_2.value) * (V_2.value - V_1.value);
  const DS_bath = -Q / T.value;
  const W_lost = T.value * (DS_gas + DS_bath);
  return { DS_gas, DS_bath, W_lost };
}
