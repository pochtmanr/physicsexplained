/**
 * MEDIUM — A scent in still air.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  D: { value: 1, units: "10⁻⁵ m²/s" },
  L: { value: 5, units: "m" },
  t: { value: 1, units: "h" },
};

export function solve(): Record<string, number> {
  const { D, L, t } = inputs;
  const d = D.value * 1e-5;
  return { days: L.value ** 2 / (2 * d) / 86400, x: 100 * Math.sqrt(2 * d * t.value * 3600) };
}
