/**
 * EXAM — How close does a charged puck get?
 *
 * A 0.50 g puck carrying +20 nC glides across a frictionless air table
 * straight at a fixed +40 nC charge, starting far away at 0.80 m/s. Find its
 * starting kinetic energy, its distance of closest approach, and its speed
 * 0.10 m from the fixed charge.
 *
 * Steps:
 *   1. K₀ = ½·m·v₀²
 *   2. r_min = k·q·Q / K₀           (all kinetic energy turned into k·q·Q/r)
 *   3. v = √(2·(K₀ − k·q·Q/r) / m)
 */

import { pointChargePotential } from "@/lib/physics/electric-potential";

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.5, units: "g" },
  v_0: { value: 0.8, units: "m/s" },
  q: { value: 20, units: "nC" },
  Q: { value: 40, units: "nC" },
  r: { value: 0.1, units: "m" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const m = inputs.m.value * 1e-3;
  const q = inputs.q.value * 1e-9;
  const Q = inputs.Q.value * 1e-9;
  const k = inputs.k.value;
  const K0 = 0.5 * m * inputs.v_0.value ** 2;
  // U(r) = q·V(r), with V the potential of the fixed charge.
  const kqQ = q * pointChargePotential(Q, 1, k);
  const r_min = kqQ / K0;
  const v = Math.sqrt((2 * (K0 - q * pointChargePotential(Q, inputs.r.value, k))) / m);
  return { K_0: K0 * 1e3, r_min, v }; // K_0 in mJ
}
