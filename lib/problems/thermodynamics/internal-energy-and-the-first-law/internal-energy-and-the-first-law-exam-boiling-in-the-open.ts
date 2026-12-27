/**
 * EXAM — 0.250 kg of water boils away at 100 °C and 101.325 kPa. Steam takes 1.67 m³/kg,
 * the water's own volume is neglected, L_v = 2260 kJ/kg. Find Q, W, ΔU and the share W/Q.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.25, units: "kg" },
  L: { value: 2260, units: "kJ/kg" },
  P: { value: 101.325, units: "kPa" },
  v: { value: 1.67, units: "m³/kg" },
};

export function solve(): Record<string, number> {
  const Q = inputs.m.value * inputs.L.value; // kJ
  const W = inputs.P.value * inputs.m.value * inputs.v.value; // kPa·m³ = kJ
  return { Q, W, dU: Q - W, share: (100 * W) / Q };
}
