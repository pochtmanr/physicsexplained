/**
 * EASY — A coupling and its temperature.
 */
import { TC_2D } from "@/lib/physics/thermodynamics/ising";

export const inputs: Record<string, { value: number; units: string }> = {
  J: { value: 2.5, units: "meV" },
  k: { value: 0.08617, units: "meV/K" },
};

export function solve(): Record<string, number> {
  const { J, k } = inputs;
  return {
    Tc: (TC_2D * J.value) / k.value,
    // Four bonds, each from −J to +J.
    dE: 4 * 2 * J.value,
  };
}
