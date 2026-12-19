/**
 * MEDIUM — Stopping voltage for caesium.
 *
 * A 405 nm violet laser shines on a caesium cathode (work function 2.14 eV).
 * Find the stopping voltage, and the longest wavelength that frees electrons
 * from caesium at all.
 *
 * Steps:
 *   1. V_s = (hc/λ − φ)/e, which in volts is the same number as K_max in eV
 *   2. λ₀ = hc/φ
 */

import { stoppingVoltage } from "@/lib/physics/quantum/photoelectric";

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 405, units: "nm" },
  phi: { value: 2.14, units: "eV" },
  hc: { value: 1239.84, units: "eV·nm" },
};

export function solve(): Record<string, number> {
  const hc = inputs.hc.value;
  return {
    V_s: stoppingVoltage(hc / inputs.lambda.value, inputs.phi.value),
    lambda_0: hc / inputs.phi.value,
  };
}
