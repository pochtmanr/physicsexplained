/**
 * EASY — Work at constant temperature.
 *
 * One mole of ideal gas at 300 K expands slowly from 10 L to 25 L.
 *
 * Steps:
 *   1. W: nRT ln(V₂/V₁)
 *   2. P_2: nRT / V₂ (kPa, with V in litres)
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
  const nRT = n.value * R.value * T.value;
  const W = nRT * Math.log(V_2.value / V_1.value);
  const P_2 = nRT / V_2.value;
  return { W, P_2 };
}
