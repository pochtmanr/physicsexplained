/**
 * MEDIUM — boiling point at 65 kPa.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  P: { value: 65, units: "kPa" },
  P0: { value: 101.325, units: "kPa" },
  T0: { value: 373.15, units: "K" },
  L: { value: 40650, units: "J/mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const ln = Math.log(inputs.P0.value / inputs.P.value);
  const Tb = 1 / (1 / inputs.T0.value + (inputs.R.value / inputs.L.value) * ln);
  return { ln, Tb, celsius: Tb - 273.15 };
}
