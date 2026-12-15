/**
 * EASY — Flux through a closed box.
 *
 * A closed box holds a +5.0 nC and a −2.0 nC charge. A +4.0 nC charge sits
 * just outside it. Find the charge enclosed and the net flux out of the box.
 *
 * Steps:
 *   1. Q_enc = q₁ + q₂          (the outside charge does not count)
 *   2. Φ = Q_enc / ε₀           (Gauss's law; the box's shape does not enter)
 */

import { enclosedFlux } from "@/lib/physics/gauss";

export const inputs: Record<string, { value: number; units: string }> = {
  q_1: { value: 5, units: "nC" },
  q_2: { value: -2, units: "nC" },
  q_3: { value: 4, units: "nC" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const Q_enc = inputs.q_1.value + inputs.q_2.value; // nC; q_3 is outside
  const Phi = enclosedFlux(Q_enc * 1e-9, inputs.eps_0.value);
  return { Q_enc, Phi };
}
