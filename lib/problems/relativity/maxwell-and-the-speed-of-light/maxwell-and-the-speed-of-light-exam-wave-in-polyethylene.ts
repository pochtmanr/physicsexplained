/**
 * EXAM — A plane wave in polyethylene.
 *
 * Steps:
 *   1. v: c/√ε_r
 *   2. lambda: v/f
 *   3. B: E/v
 */

export const inputs = {
  eps_r: { value: 2.25, units: "" },
  f: { value: 100, units: "MHz" },
  E: { value: 3, units: "V/m" },
  c: { value: 299792458, units: "m/s" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const v = inputs.c.value / Math.sqrt(inputs.eps_r.value); // m/s
  return { v: v / 1000, lambda: v / (inputs.f.value * 1e6), B: (inputs.E.value / v) * 1e9 };
}
