/**
 * CHALLENGE — Domains in a chain.
 */
import { chainCorrelationLength, chainWallShare } from "@/lib/physics/thermodynamics/ising-figures";

export const inputs: Record<string, { value: number; units: string }> = {
  J: { value: 4, units: "meV" },
  T: { value: 20, units: "K" },
  k: { value: 0.08617, units: "meV/K" },
  r: { value: 100, units: "" },
};

export function solve(): Record<string, number> {
  const { J, T, k, r } = inputs;
  // Temperature in units of J/k_B.
  const reduced = (k.value * T.value) / J.value;
  const p = chainWallShare(reduced);
  const xi = chainCorrelationLength(reduced);
  return { p_formula: p, L: 1 / p, xi, g: Math.exp(-r.value / xi) };
}
