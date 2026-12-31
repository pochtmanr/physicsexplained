/**
 * EASY — pressure of a skater and the shift of the melting point. N/mm² = MPa.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 70, units: "kg" },
  g: { value: 9.81, units: "m/s²" },
  A: { value: 200, units: "mm²" },
  s: { value: 13.5, units: "MPa/K" },
};

export function solve(): Record<string, number> {
  const p = (inputs.m.value * inputs.g.value) / inputs.A.value;
  return { p, shift: p / inputs.s.value };
}
