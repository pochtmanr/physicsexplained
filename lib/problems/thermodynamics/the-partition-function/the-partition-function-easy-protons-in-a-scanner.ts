/**
 * EASY — Protons in a scanner.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  eps: { value: 8.46, units: "10⁻²⁶ J" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
  T: { value: 310, units: "K" },
};

export function solve(): Record<string, number> {
  const { eps, k, T } = inputs;
  const x = (eps.value * 1e-26) / (k.value * 1e-23 * T.value);
  return { x: x * 1e5, excess: 1e6 * Math.tanh(x / 2) };
}
