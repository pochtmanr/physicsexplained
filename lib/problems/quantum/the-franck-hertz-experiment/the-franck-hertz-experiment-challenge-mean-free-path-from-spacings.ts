/**
 * CHALLENGE — The mean free path from a growing dip spacing.
 *
 * Rapior, Sengstock & Baev (Am. J. Phys. 74, 423, 2006) measured 5.03 V
 * between the 11th and 12th dips of a mercury tube with a 7 mm gap, and took
 * the lowest excitation energy as 4.67 eV. Using their model,
 * ΔU(n) = [1 + (λ/L)(2n − 1)]·E_a/e, find λ/L and the mean free path λ.
 *
 * Steps:
 *   1. λ/L = (e·ΔU/E_a − 1) / (2n − 1)
 *   2. λ = (λ/L)·L, in micrometres
 */

export const inputs: Record<string, { value: number; units: string }> = {
  E_a: { value: 4.67, units: "eV" },
  dU: { value: 5.03, units: "V" },
  n: { value: 12, units: "" },
  L: { value: 7, units: "mm" },
};

export function solve(): Record<string, number> {
  const ratio = (inputs.dU.value / inputs.E_a.value - 1) / (2 * inputs.n.value - 1);
  const lambda = ratio * inputs.L.value * 1000; // mm → µm
  return { ratio, lambda };
}
