/**
 * EXAM — Which metal is the foil? Two ring radii, one voltage.
 *
 * Steps:
 *   1. ratio: (r₂/r₁)²
 *   2. lambda: relativistic h/p, in pm
 *   3. d: spacing for the first ring, d = λL/r₁ (pm·cm/mm = 0.01 nm)
 *   4. a: cube edge, a = √3 d for the (111) planes
 */

export const inputs: Record<string, { value: number; units: string }> = {
  V: { value: 50.0, units: "kV" },
  L: { value: 32.5, units: "cm" },
  r_1: { value: 8.34, units: "mm" },
  r_2: { value: 9.63, units: "mm" },
  h: { value: 6.626e-34, units: "J·s" },
  m: { value: 9.109e-31, units: "kg" },
  q: { value: 1.602e-19, units: "C" },
  mc2: { value: 511.0, units: "keV" },
};

export function solve(): Record<string, number> {
  const V = inputs.V.value;
  const p = Math.sqrt(2 * inputs.m.value * inputs.q.value * V * 1000 * (1 + V / (2 * inputs.mc2.value)));
  const lambda = (inputs.h.value / p) * 1e12;
  const d = (lambda * inputs.L.value) / inputs.r_1.value / 100;
  return { ratio: (inputs.r_2.value / inputs.r_1.value) ** 2, lambda, d, a: Math.sqrt(3) * d };
}
