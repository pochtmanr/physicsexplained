/**
 * EXAM — boiling point in a pressure cooker, by the tangent and by the curve.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  P0: { value: 101.325, units: "kPa" },
  P: { value: 202.65, units: "kPa" },
  T0: { value: 373.15, units: "K" },
  L: { value: 40650, units: "J/mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const T0 = inputs.T0.value;
  const slope = (inputs.L.value * inputs.P0.value) / (inputs.R.value * T0 * T0);
  const line = (inputs.P.value - inputs.P0.value) / slope;
  const T = 1 / (1 / T0 - (inputs.R.value / inputs.L.value) * Math.log(inputs.P.value / inputs.P0.value));
  return { slope, line, curve: T - T0 };
}
