/** MEDIUM — copper at 2 K: electrons against lattice, and where they are equal. */
import { debyeHeatCapacity, sommerfeldEntropy } from "@/lib/physics/thermodynamics/third-law";
import { electronLatticeCrossover } from "@/lib/physics/thermodynamics/third-law-figures";

export const inputs = {
  T: { value: 2.0, units: "K" },
  gamma: { value: 0.695, units: "mJ/(mol·K²)" },
  theta: { value: 343, units: "K" },
  R: { value: 8.314, units: "J/(mol·K)" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { T, gamma, theta } = inputs;
  // For a heat capacity γT the entropy has the same value, γT.
  return {
    electrons: sommerfeldEntropy(T.value, gamma.value),
    lattice: debyeHeatCapacity(T.value, theta.value) * 1e3,
    equal: electronLatticeCrossover(gamma.value * 1e-3, theta.value),
  };
}
