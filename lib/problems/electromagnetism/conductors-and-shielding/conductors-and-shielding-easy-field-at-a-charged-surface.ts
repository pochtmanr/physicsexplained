/**
 * EASY — The field just outside a charged conductor.
 *
 * A charged metal plate carries 2.0 µC/m² on its surface. Find the size of
 * the field just outside it.
 *
 * Steps:
 *   1. E = σ / ε₀      (conductor: all the flux leaves through the outside face)
 */

import { surfaceFieldFromSigma } from "@/lib/physics/conductors";

export const inputs: Record<string, { value: number; units: string }> = {
  sigma: { value: 2, units: "µC/m²" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const E = surfaceFieldFromSigma(inputs.sigma.value * 1e-6, inputs.eps_0.value);
  return { E };
}
