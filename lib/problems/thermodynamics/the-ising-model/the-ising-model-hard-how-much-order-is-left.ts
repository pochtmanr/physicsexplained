/**
 * HARD — How much order is left.
 */
import { TC_2D, onsagerMagnetization } from "@/lib/physics/thermodynamics/ising";

export const inputs: Record<string, { value: number; units: string }> = {
  T: { value: 2, units: "J/k_B" },
  m0: { value: 0.5, units: "" },
};

export function solve(): Record<string, number> {
  const m = onsagerMagnetization(inputs.T.value);
  // Bisection: the magnetisation falls steadily from 1 to 0 below T_c.
  let low = 1;
  let high = TC_2D;
  for (let i = 0; i < 60; i++) {
    const middle = (low + high) / 2;
    if (onsagerMagnetization(middle) > inputs.m0.value) low = middle;
    else high = middle;
  }
  return { m, up: 50 * (1 + m), Th: low };
}
