/**
 * CHALLENGE — The mass a hot-air balloon of 2800 m³ can hold up, air inside at 100 °C and outside at 15 °C.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  V: { value: 2800, units: "m³" },
  P: { value: 101325, units: "Pa" },
  M: { value: 0.02896, units: "kg/mol" },
  R: { value: 8.314462618, units: "J/(mol·K)" },
  To: { value: 288, units: "K" },
  Ti: { value: 373, units: "K" },
};

export function solve(): Record<string, number> {
  const density = (T: number) => (inputs.P.value * inputs.M.value) / (inputs.R.value * T);
  const ro = density(inputs.To.value);
  const ri = density(inputs.Ti.value);
  return { ro, ri, m: inputs.V.value * (ro - ri) };
}
