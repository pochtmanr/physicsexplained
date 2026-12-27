/**
 * HARD — The tail at twice the temperature.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 4.651, units: "10⁻²⁶ kg" },
  v: { value: 1000, units: "m/s" },
  T_1: { value: 300, units: "K" },
  T_2: { value: 600, units: "K" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
};

export function solve(): Record<string, number> {
  const { m, v, T_1, T_2, k } = inputs;
  const x = (m.value * v.value ** 2) / (2000 * k.value * T_1.value);
  const r = (T_1.value / T_2.value) ** 1.5 * Math.exp(x * (1 - T_1.value / T_2.value));
  return { x, r };
}
