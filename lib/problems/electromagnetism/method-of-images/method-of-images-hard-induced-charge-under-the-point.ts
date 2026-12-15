/**
 * HARD — The induced charge on a grounded plate.
 *
 * A +20 nC charge sits 2.0 cm above a large grounded plate. Find the field at
 * the plate directly below the charge, the surface charge density there, and
 * the density 2.0 cm to the side of that point.
 *
 * Steps:
 *   1. E₀ = 2·k·q / d²              (charge and image, both d away, fields add)
 *   2. σ₀ = −q / (2π·d²)            (σ(x) = −q·d / (2π·(x² + d²)^(3/2)) at x = 0)
 *   3. σ(d) = σ₀ / 2^(3/2)
 */

import { pointChargeField } from "@/lib/physics/electric-field";
import { imageChargeForPlane } from "@/lib/physics/method-of-images";

export const inputs: Record<string, { value: number; units: string }> = {
  q: { value: 20, units: "nC" },
  d: { value: 2.0, units: "cm" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

/** Induced surface charge density at distance x along the plate from the foot of the charge. */
function sigmaAt(q: number, d: number, x: number): number {
  return (-q * d) / (2 * Math.PI * (x * x + d * d) ** 1.5);
}

export function solve(): Record<string, number> {
  const q = inputs.q.value * 1e-9;
  const d = inputs.d.value * 1e-2;
  const k = inputs.k.value;
  const image = imageChargeForPlane(q, d);
  const E_0 = pointChargeField(q, d, k) + pointChargeField(image.q, -image.y, k);
  return {
    E_0,
    sigma_0: sigmaAt(q, d, 0) * 1e6, // µC/m²
    sigma_d: sigmaAt(q, d, d) * 1e6,
  };
}
