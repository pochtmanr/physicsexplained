/**
 * CHALLENGE — Work from two tanks.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 10, units: "kg" },
  c: { value: 4186, units: "J/(kg·K)" },
  T_1: { value: 353, units: "K" },
  T_2: { value: 293, units: "K" },
};

export function solve(): Record<string, number> {
  const { m, c, T_1, T_2 } = inputs;
  const T_f = Math.sqrt(T_1.value * T_2.value);
  const C = m.value * c.value;
  const W = (C * (T_1.value - T_f) - C * (T_f - T_2.value)) / 1000;
  const T_m = (T_1.value + T_2.value) / 2;
  const DS = C * Math.log(T_m / T_1.value) + C * Math.log(T_m / T_2.value);
  return { T_f, W, DS };
}
