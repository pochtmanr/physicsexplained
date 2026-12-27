/**
 * MEDIUM — Two lines of silver.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  f: { value: 45, units: "1/s" },
  l: { value: 60, units: "mm" },
  x_1: { value: 8, units: "mm" },
  x_2: { value: 30, units: "mm" },
  D: { value: 1.26, units: "mm" },
  m: { value: 17.91, units: "10⁻²⁶ kg" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
};

export function solve(): Record<string, number> {
  const { f, l, x_1, x_2, D, m, k } = inputs;
  // mm²/mm gives mm/s; divide by 1000 for m/s.
  const v = (2 * Math.PI * f.value * (l.value - x_1.value) * (l.value - x_2.value)) / (D.value / 2) / 1000;
  return { v, T: (m.value * v * v) / (4000 * k.value) };
}
