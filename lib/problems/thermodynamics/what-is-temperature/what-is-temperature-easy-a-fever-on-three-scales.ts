/**
 * EASY — A fever on three scales.
 *
 * A thermometer marked in Fahrenheit reads 104 °F. Find the same temperature
 * in degrees Celsius and in kelvin.
 *
 * Steps:
 *   1. T_C = (T_F − 32) · 5/9
 *   2. T = T_C + 273.15
 */

export const inputs: Record<string, { value: number; units: string }> = {
  T_F: { value: 104, units: "°F" },
};

export function solve(): Record<string, number> {
  const T_C = ((inputs.T_F.value - 32) * 5) / 9;
  return { T_C, T_K: T_C + 273.15 };
}
