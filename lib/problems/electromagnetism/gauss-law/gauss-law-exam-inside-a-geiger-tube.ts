/**
 * EXAM — The field inside a Geiger counter tube.
 *
 * A thin central wire of radius 0.050 mm carries 2.0 nC per metre, inside a
 * metal tube of radius 1.0 cm. Find the charge on a 0.10 m length of wire,
 * the field at the wire's surface and just inside the tube wall, and their
 * ratio.
 *
 * Steps:
 *   1. Q_enc = λ·L
 *   2. E_a = λ / (2π·ε₀·a)       (at the wire's surface)
 *   3. E_b = λ / (2π·ε₀·b)       (just inside the wall)
 *   4. E_a / E_b = b / a
 */

import { fieldFromLineSymmetry } from "@/lib/physics/gauss";

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 2, units: "nC/m" },
  a: { value: 0.05, units: "mm" },
  b: { value: 1.0, units: "cm" },
  L: { value: 0.1, units: "m" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const eps0 = inputs.eps_0.value;
  const lambda = inputs.lambda.value * 1e-9;
  const Q_enc = inputs.lambda.value * inputs.L.value; // nC
  const E_a = fieldFromLineSymmetry(lambda, inputs.a.value * 1e-3, eps0);
  const E_b = fieldFromLineSymmetry(lambda, inputs.b.value * 1e-2, eps0);
  return { Q_enc, E_a, E_b, ratio: E_a / E_b };
}
