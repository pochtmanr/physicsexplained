/**
 * MEDIUM — ΔG of melting for ice at −18 °C, with the values of ΔH and ΔS taken at 0 °C.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  L: { value: 6010, units: "J/mol" },
  Tm: { value: 273.15, units: "K" },
  T: { value: 255.15, units: "K" },
};

export function solve(): Record<string, number> {
  const dS = inputs.L.value / inputs.Tm.value;
  const tdS = inputs.T.value * dS;
  return { dS, tdS, dG: inputs.L.value - tdS };
}
