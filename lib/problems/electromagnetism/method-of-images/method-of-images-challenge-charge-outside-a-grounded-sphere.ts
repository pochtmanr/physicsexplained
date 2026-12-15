/**
 * CHALLENGE — A charge outside a grounded metal sphere.
 *
 * A +10 nC charge sits 0.20 m from the centre of a grounded metal sphere of
 * radius 0.10 m. Find the image charge, where it sits, and the force on the
 * real charge.
 *
 * Steps:
 *   1. q′ = −q·R / a
 *   2. b = R² / a             (from the centre, toward the real charge)
 *   3. F = k·q·|q′| / (a − b)²
 */

import { coulombMagnitude } from "@/lib/physics/coulomb";
import { imageChargeForSphere } from "@/lib/physics/method-of-images";

export const inputs: Record<string, { value: number; units: string }> = {
  q: { value: 10, units: "nC" },
  R: { value: 0.1, units: "m" },
  a: { value: 0.2, units: "m" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const q = inputs.q.value * 1e-9;
  const a = inputs.a.value;
  const image = imageChargeForSphere(q, a, inputs.R.value);
  const F = coulombMagnitude(q, image.q, a - image.distance, inputs.k.value);
  return { q_img: image.q * 1e9, b: image.distance, F: F * 1e6 }; // nC, m, µN
}
