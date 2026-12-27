/**
 * EXAM — Hydrogen at 700 bar and 300 K: the ideal gas law against the real compressibility factor.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  P: { value: 7e7, units: "Pa" },
  V: { value: 0.125, units: "m³" },
  T: { value: 300, units: "K" },
  Z: { value: 1.449, units: "" },
  M: { value: 0.002016, units: "kg/mol" },
  R: { value: 8.314462618, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const ideal = (inputs.P.value * inputs.V.value * inputs.M.value) / (inputs.R.value * inputs.T.value);
  return { ideal, m: ideal / inputs.Z.value, less: 100 * (1 - 1 / inputs.Z.value) };
}
