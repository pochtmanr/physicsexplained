/**
 * MEDIUM — The unlabelled cylinder.
 *
 * The speed of sound in a gas of known molar mass gives γ, and γ gives f.
 *
 * Steps:
 *   1. γ = M v² / (R T)
 *   2. f = 2 / (γ − 1)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  v: { value: 322.6, units: "m/s" },
  M: { value: 0.03995, units: "kg/mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
  T: { value: 300, units: "K" },
};

export function solve(): Record<string, number> {
  const gamma = (inputs.M.value * inputs.v.value ** 2) / (inputs.R.value * inputs.T.value);
  return { gamma, f: 2 / (gamma - 1) };
}
