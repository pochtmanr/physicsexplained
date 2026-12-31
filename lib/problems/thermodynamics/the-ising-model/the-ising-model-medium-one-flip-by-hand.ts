/**
 * MEDIUM — One flip by hand.
 */
import { acceptanceProbability } from "@/lib/physics/thermodynamics/ising";

export const inputs: Record<string, { value: number; units: string }> = {
  a: { value: 3, units: "" },
  d: { value: 1, units: "" },
  T: { value: 2, units: "J/k_B" },
};

export function solve(): Record<string, number> {
  const { a, d, T } = inputs;
  const dE = 2 * (a.value - d.value);
  const P = acceptanceProbability(dE, T.value);
  return { dE, P, back: acceptanceProbability(-dE, T.value) / P };
}
