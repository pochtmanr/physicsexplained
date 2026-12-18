/**
 * EXAM — Fictitious forces on a puck crossing a turntable.
 *
 * Steps:
 *   1. F_cor = 2 m ω v
 *   2. F_cf = m ω² r
 *   3. a_cor = 2 ω v
 */

import { centrifugalAccel2D, coriolisAccel2D } from "@/lib/physics/rotating-frame";

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.1, units: "kg" },
  omega: { value: 3, units: "rad/s" },
  v: { value: 2, units: "m/s" },
  r: { value: 0.5, units: "m" },
};

export function solve(): Record<string, number> {
  const { m, omega, v, r } = { m: inputs.m.value, omega: inputs.omega.value, v: inputs.v.value, r: inputs.r.value };
  // Velocity along x, rotation about z: the library gives the Coriolis acceleration vector.
  const aCor = coriolisAccel2D({ omegaZ: omega }, { x: v, y: 0 });
  const a_cor = Math.hypot(aCor.x, aCor.y);
  const F_cor = m * a_cor;
  const aCf = centrifugalAccel2D({ omegaZ: omega }, { x: r, y: 0 });
  const F_cf = m * Math.hypot(aCf.x, aCf.y);
  return { F_cor, F_cf, a_cor };
}
