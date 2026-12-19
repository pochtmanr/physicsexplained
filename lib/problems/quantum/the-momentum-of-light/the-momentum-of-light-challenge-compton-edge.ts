/**
 * CHALLENGE — The Compton edge of caesium-137.
 *
 * ¹³⁷Cs emits gamma rays of 661.7 keV. In a detector, the largest energy one
 * Compton scattering can give an electron sets a sharp edge in the spectrum.
 * Find the energy of the back-scattered photon and that maximum.
 *
 * Steps:
 *   1. E_back: E′ = E / (1 + 2E/m_ec²), the photon sent straight back (θ = 180°)
 *   2. K_max: E − E′
 */

export const inputs: Record<string, { value: number; units: string }> = {
  E: { value: 661.7, units: "keV" },
  mc2: { value: 511.0, units: "keV" },
};

export function solve(): Record<string, number> {
  const { E, mc2 } = { E: inputs.E.value, mc2: inputs.mc2.value };
  const E_back = E / (1 + (2 * E) / mc2);
  return { E_back, K_max: E - E_back };
}
