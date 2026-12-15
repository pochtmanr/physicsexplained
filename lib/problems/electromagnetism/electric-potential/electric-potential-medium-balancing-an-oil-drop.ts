/**
 * MEDIUM — Holding an oil drop still, as Millikan did.
 *
 * An oil drop of mass 2.0 × 10⁻¹⁵ kg carries three extra electrons. It floats
 * between two horizontal plates 1.0 cm apart. Find the field that holds it,
 * and the voltage across the plates.
 *
 * Steps:
 *   1. E = m·g / (n·e)     (electric force balances the weight)
 *   2. V = E·d             (uniform field between plates)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 2.0e-15, units: "kg" },
  n: { value: 3, units: "" },
  q_e: { value: 1.6e-19, units: "C" },
  d: { value: 1.0, units: "cm" },
  g: { value: 9.81, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const q = inputs.n.value * inputs.q_e.value;
  const E = (inputs.m.value * inputs.g.value) / q;
  const V = E * inputs.d.value * 1e-2;
  return { E, V };
}
