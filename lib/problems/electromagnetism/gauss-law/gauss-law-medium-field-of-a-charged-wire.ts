/**
 * MEDIUM — The field of a long charged wire, by Gauss's law.
 *
 * A long straight wire carries 3.0 nC per metre. Wrap it in a Gaussian
 * cylinder of radius 5.0 cm and length 0.20 m. Find the enclosed charge, the
 * flux through the cylinder, and the field at its surface.
 *
 * Steps:
 *   1. Q_enc = λ·L
 *   2. Φ = Q_enc / ε₀           (all of it through the curved side)
 *   3. E = Φ / (2π·r·L) = λ / (2π·ε₀·r)
 */

import { enclosedFlux, fieldFromLineSymmetry } from "@/lib/physics/gauss";

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 3, units: "nC/m" },
  r: { value: 0.05, units: "m" },
  L: { value: 0.2, units: "m" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const eps0 = inputs.eps_0.value;
  const lambda = inputs.lambda.value * 1e-9;
  const Q_enc = inputs.lambda.value * inputs.L.value; // nC
  const Phi = enclosedFlux(Q_enc * 1e-9, eps0);
  const E = fieldFromLineSymmetry(lambda, inputs.r.value, eps0);
  return { Q_enc, Phi, E };
}
