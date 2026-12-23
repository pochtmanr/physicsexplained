/**
 * EASY — Wavelength of a thermal neutron.
 *
 * Steps:
 *   1. p = mv
 *   2. lambda: λ = h/p, in nm
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 1.675e-27, units: "kg" },
  v: { value: 2200, units: "m/s" },
  h: { value: 6.626e-34, units: "J·s" },
};

export function solve(): Record<string, number> {
  const m = inputs.m.value;
  const v = inputs.v.value;
  const h = inputs.h.value;
  const p = m * v;
  return { p: p * 1e24, lambda: (h / p) * 1e9 };
}
