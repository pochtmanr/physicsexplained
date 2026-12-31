/**
 * EXAM — Counting small walls.
 */
import { onsagerMagnetization } from "@/lib/physics/thermodynamics/ising";

export const inputs: Record<string, { value: number; units: string }> = {
  T: { value: 1.2, units: "J/k_B" },
};

export function solve(): Record<string, number> {
  const T = inputs.T.value;
  const wall = (steps: number) => Math.exp((-2 * steps) / T);
  const w4 = wall(4);
  const w6 = 4 * wall(6);
  return {
    w4: 1e3 * w4,
    w6: 1e3 * w6,
    loss: 1e3 * 2 * (w4 + w6),
    exact: 1e3 * (1 - onsagerMagnetization(T)),
  };
}
