/**
 * HARD — latent heat of water from two vapour pressures.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  P1: { value: 47.4, units: "kPa" },
  P2: { value: 101.4, units: "kPa" },
  T1: { value: 353.15, units: "K" },
  T2: { value: 373.15, units: "K" },
  R: { value: 8.314, units: "J/(mol·K)" },
  M: { value: 0.018015, units: "kg/mol" },
};

export function solve(): Record<string, number> {
  const L = (inputs.R.value * Math.log(inputs.P2.value / inputs.P1.value)) / (1 / inputs.T1.value - 1 / inputs.T2.value);
  return { L, perKg: L / inputs.M.value / 1000, dS: L / inputs.T2.value };
}
