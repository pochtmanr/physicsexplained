/**
 * EASY — Where does Sirius shine brightest?
 *
 * Sirius A has a surface temperature of about 9940 K. At what wavelength does
 * its black-body spectrum peak?
 *
 * Steps:
 *   1. approach (choice): Wien's displacement law, λ_max = b/T
 *   2. λ_max in nm
 */

export const inputs: Record<string, { value: number; units: string }> = {
  T: { value: 9940, units: "K" },
  b: { value: 2.898e-3, units: "m·K" },
};

export function solve(): Record<string, number> {
  const lambda_max = (inputs.b.value / inputs.T.value) * 1e9;
  return { lambda_max };
}
