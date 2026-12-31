/** EASY — atoms in the lowest state of a trap at 200 nK. */
import { trapCondensateFraction } from "@/lib/physics/thermodynamics/bose-condensation";

export const inputs = {
  N: { value: 40000, units: "" },
  T_c: { value: 289, units: "nK" },
  T: { value: 200, units: "nK" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const T = inputs.T.value;
  const Tc = inputs.T_c.value;
  const share = trapCondensateFraction(T, Tc);
  return { ratio: T / Tc, share, number: inputs.N.value * share };
}
