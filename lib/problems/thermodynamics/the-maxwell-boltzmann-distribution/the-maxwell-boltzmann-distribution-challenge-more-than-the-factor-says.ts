/**
 * CHALLENGE — More than the factor says.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  E: { value: 0.26, units: "eV" },
  T: { value: 300, units: "K" },
  k: { value: 8.617, units: "10⁻⁵ eV/K" },
};

export function solve(): Record<string, number> {
  const { E, T, k } = inputs;
  const x = (1e5 * E.value) / (k.value * T.value);
  const w = 1e5 * Math.exp(-x);
  const q = (2 / Math.sqrt(Math.PI)) * Math.sqrt(x) * (1 + 1 / (2 * x)) * w;
  return { x, w, q };
}
