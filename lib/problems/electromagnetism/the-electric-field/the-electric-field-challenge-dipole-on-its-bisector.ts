/**
 * CHALLENGE — The field of a dipole on its perpendicular bisector.
 *
 * Charges of +3.0 nC and −3.0 nC are 0.040 m apart. Find the field at a point
 * on the perpendicular bisector 0.10 m from the centre, and how much it drops
 * when that distance doubles.
 *
 * Steps:
 *   1. E_P = 2·(k·q / r²)·(d/2) / r with r² = y² + d²/4, i.e.
 *      E_P = k·q·d / (y² + d²/4)^(3/2), parallel to the axis
 *   2. E(2y) / E(y) = ((y² + d²/4) / (4y² + d²/4))^(3/2), which tends to 1/8
 */

import { pointChargeField } from "@/lib/physics/electric-field";

export const inputs: Record<string, { value: number; units: string }> = {
  q: { value: 3, units: "nC" },
  d: { value: 0.04, units: "m" },
  y: { value: 0.1, units: "m" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

/** Field on the bisector at distance y: each charge's field times its axial share, twice. */
function bisectorField(y: number): number {
  const q = inputs.q.value * 1e-9;
  const halfD = inputs.d.value / 2;
  const r = Math.hypot(y, halfD);
  return 2 * pointChargeField(q, r, inputs.k.value) * (halfD / r);
}

export function solve(): Record<string, number> {
  const y = inputs.y.value;
  const E_P = bisectorField(y);
  const ratio = bisectorField(2 * y) / E_P;
  return { E_P, ratio };
}
