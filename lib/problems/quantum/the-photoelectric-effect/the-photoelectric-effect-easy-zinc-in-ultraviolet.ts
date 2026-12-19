/**
 * EASY — Zinc in ultraviolet light.
 *
 * Ultraviolet light of wavelength 250 nm falls on a clean zinc plate
 * (work function 3.63 eV, CRC polycrystalline). Find the photon energy and
 * the largest kinetic energy of the electrons it frees.
 *
 * Steps:
 *   1. E_ph = hc/λ
 *   2. K_max = E_ph − φ
 */

import { maxKineticEnergyEv } from "@/lib/physics/quantum/photoelectric";

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 250, units: "nm" },
  phi: { value: 3.63, units: "eV" },
  hc: { value: 1239.84, units: "eV·nm" },
};

export function solve(): Record<string, number> {
  const E_ph = inputs.hc.value / inputs.lambda.value;
  return { E_ph, K_max: maxKineticEnergyEv(E_ph, inputs.phi.value) };
}
