/**
 * MEDIUM — How many dips fit in a sweep.
 *
 * Mercury's excitation energy is 4.89 eV and the tube has a contact potential
 * of 2.1 V. The accelerating voltage is swept from 0 to 30 V. Where is the
 * first dip, and how many dips are recorded?
 *
 * Steps:
 *   1. U_1 = U_c + E_a/e
 *   2. N = largest n with U_c + n·E_a/e ≤ U_max
 */

import { dipsBelow, dipVoltage } from "@/lib/physics/quantum/franck-hertz";

export const inputs: Record<string, { value: number; units: string }> = {
  E_a: { value: 4.89, units: "eV" },
  U_c: { value: 2.1, units: "V" },
  U_max: { value: 30, units: "V" },
};

export function solve(): Record<string, number> {
  const p = { excitationEv: inputs.E_a.value, mfpRatio: 0, contactV: inputs.U_c.value };
  return { U_1: dipVoltage(1, p), N: dipsBelow(inputs.U_max.value, p) };
}
