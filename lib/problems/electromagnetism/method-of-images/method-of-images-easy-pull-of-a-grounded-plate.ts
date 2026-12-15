/**
 * EASY — The pull of a grounded metal plate on a charge.
 *
 * A +20 nC charge sits 1.0 cm above a large grounded metal plate. Find the
 * force pulling it toward the plate.
 *
 * Steps:
 *   1. F = k·q² / (2d)²     (Coulomb force from the image −q, 2d away)
 */

import { coulombMagnitude } from "@/lib/physics/coulomb";
import { imageChargeForPlane } from "@/lib/physics/method-of-images";

export const inputs: Record<string, { value: number; units: string }> = {
  q: { value: 20, units: "nC" },
  d: { value: 1.0, units: "cm" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const q = inputs.q.value * 1e-9;
  const d = inputs.d.value * 1e-2;
  const image = imageChargeForPlane(q, d);
  const F = coulombMagnitude(q, image.q, d - image.y, inputs.k.value);
  return { F: F * 1e3 }; // mN
}
