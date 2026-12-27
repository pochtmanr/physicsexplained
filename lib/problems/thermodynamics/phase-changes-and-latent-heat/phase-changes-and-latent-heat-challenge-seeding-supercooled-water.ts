/**
 * CHALLENGE — Seeding supercooled water.
 *
 * 0.3 kg of water supercooled to −12 °C is seeded in an insulated vessel.
 * Find the fraction that freezes, the mass of ice, and the heat that must
 * still be removed to freeze the rest.
 *
 * Steps:
 *   1. f = c ΔT / L_f           (formula, then number)
 *   2. m_ice = f · m
 *   3. Q_rest = m (L_f − c ΔT)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.3, units: "kg" },
  dT: { value: 12, units: "K" },
  c: { value: 4.186, units: "kJ/(kg·K)" },
  L_f: { value: 334, units: "kJ/kg" },
};

export function solve(): Record<string, number> {
  const f = (inputs.c.value * inputs.dT.value) / inputs.L_f.value;
  return {
    f_formula: f,
    f,
    m_ice: f * inputs.m.value * 1000,
    Q_rest: inputs.m.value * (inputs.L_f.value - inputs.c.value * inputs.dT.value),
  };
}
