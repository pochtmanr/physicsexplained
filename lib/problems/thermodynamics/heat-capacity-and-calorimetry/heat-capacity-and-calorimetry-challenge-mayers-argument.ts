/**
 * CHALLENGE — Mayer's argument.
 *
 * From the two specific heats of air, in calories, and the work a gram of air
 * does when it is warmed at constant pressure, in joules, find how many joules
 * make one calorie.
 *
 * Steps:
 *   1. c_P − c_V = c_P (1 − 1/γ), cal/(g·K)
 *   2. work per gram and kelvin = R / M, J/(g·K)
 *   3. J = (R / M) / (c_P − c_V)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  c_P: { value: 0.24, units: "cal/(g·K)" },
  k: { value: 1.4, units: "" },
  M: { value: 28.96, units: "g/mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const dc = inputs.c_P.value * (1 - 1 / inputs.k.value);
  const w = inputs.R.value / inputs.M.value;
  return { dc, w, J: w / dc };
}
