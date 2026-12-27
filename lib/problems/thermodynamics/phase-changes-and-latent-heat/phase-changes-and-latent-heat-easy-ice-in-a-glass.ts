/**
 * EASY — Ice in a glass.
 *
 * A 20 g ice cube at 0 °C melts in 250 g of water. Find the heat the melting
 * takes and the fall in the water's temperature that this heat alone causes.
 *
 * Steps:
 *   1. Q = m_ice · L_f
 *   2. ΔT = Q / (m_w · c)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m_ice: { value: 0.02, units: "kg" },
  L_f: { value: 334, units: "kJ/kg" },
  m_w: { value: 0.25, units: "kg" },
  c: { value: 4.186, units: "kJ/(kg·K)" },
};

export function solve(): Record<string, number> {
  const Q = inputs.m_ice.value * inputs.L_f.value;
  return { Q, dT: Q / (inputs.m_w.value * inputs.c.value) };
}
