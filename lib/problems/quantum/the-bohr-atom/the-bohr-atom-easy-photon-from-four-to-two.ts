/**
 * EASY — The photon from n = 4 to n = 2.
 *
 * A hydrogen atom drops from n = 4 to n = 2. Find the energies of both levels
 * and the energy of the photon it emits.
 *
 * Steps:
 *   1. E_4 = −13.6 eV / 4²
 *   2. E_2 = −13.6 eV / 2²
 *   3. E_photon = E_4 − E_2
 */

export const inputs: Record<string, { value: number; units: string }> = {
  E_R: { value: 13.6, units: "eV" },
  n_u: { value: 4, units: "" },
  n_l: { value: 2, units: "" },
};

export function solve(): Record<string, number> {
  const E_u = -inputs.E_R.value / inputs.n_u.value ** 2;
  const E_l = -inputs.E_R.value / inputs.n_l.value ** 2;
  return { E_u, E_l, dE: E_u - E_l };
}
