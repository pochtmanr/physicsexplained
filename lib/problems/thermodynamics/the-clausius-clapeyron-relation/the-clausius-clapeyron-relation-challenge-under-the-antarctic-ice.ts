/**
 * CHALLENGE — the melting point under 3750 m of ice.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  h: { value: 3750, units: "m" },
  ri: { value: 917, units: "kg/m³" },
  rw: { value: 1000, units: "kg/m³" },
  g: { value: 9.81, units: "m/s²" },
  L: { value: 334000, units: "J/kg" },
  T: { value: 273.15, units: "K" },
};

export function solve(): Record<string, number> {
  const p = (inputs.ri.value * inputs.g.value * inputs.h.value) / 1e6;
  const dV = 1 / inputs.rw.value - 1 / inputs.ri.value;
  const slope = inputs.L.value / (inputs.T.value * dV) / 1e6;
  return { p, slope, shift: p / slope };
}
