/** EASY — Two particles in five states: 15 arrangements for bosons, 10 for fermions. */
import { countArrangements, togetherShare } from "@/lib/physics/thermodynamics/quantum-gases";

export const inputs: Record<string, { value: number; units: string }> = {
  g: { value: 5, units: "" },
};

export function solve(): Record<string, number> {
  const g = inputs.g.value;
  return {
    bosons: countArrangements("bosons", 2, g),
    fermions: countArrangements("fermions", 2, g),
    share: togetherShare("bosons", 2, g) ?? 0,
  };
}
