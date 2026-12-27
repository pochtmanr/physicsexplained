/**
 * CHALLENGE — Why Joule saw nothing.
 *
 * 2.08 mol of air expand freely from 2.24 L to 4.44 L beside 7.5 kg of water.
 *
 * Steps:
 *   1. dT_gas: (a n / C_V)(1/V₁ − 1/(V₁ + V₂)), volumes in m³
 *   2. C_gas: n C_V
 *   3. dT_water: C_gas dT_gas / (C_gas + m c)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  n: { value: 2.08, units: "mol" },
  V_1: { value: 2.24, units: "L" },
  V_2: { value: 2.2, units: "L" },
  a: { value: 0.137, units: "Pa·m⁶/mol²" },
  C_V: { value: 20.8, units: "J/(mol·K)" },
  m: { value: 7.5, units: "kg" },
  c: { value: 4186, units: "J/(kg·K)" },
};

export function solve(): Record<string, number> {
  const { n, V_1, V_2, a, C_V, m, c } = inputs;
  const before = V_1.value / 1000;
  const after = (V_1.value + V_2.value) / 1000;
  const dT_gas = ((a.value * n.value) / C_V.value) * (1 / before - 1 / after);
  const C_gas = n.value * C_V.value;
  const dT_water = (C_gas * dT_gas) / (C_gas + m.value * c.value);
  return { dT_gas, C_gas, dT_water };
}
