/**
 * EXAM — From a recorded curve to an emission line.
 *
 * A student records five current dips; the first at 7.0 V and the fifth at
 * 26.6 V. Find the excitation energy, the contact potential and the
 * wavelength of the light the excited atoms emit.
 *
 * Steps:
 *   1. E_a = e·(U_5 − U_1)/4
 *   2. U_c = U_1 − E_a/e
 *   3. λ = hc / E_a
 */

export const inputs: Record<string, { value: number; units: string }> = {
  U_1: { value: 7, units: "V" },
  U_5: { value: 26.6, units: "V" },
  hc: { value: 1239.84, units: "eV·nm" },
};

export function solve(): Record<string, number> {
  const E_a = (inputs.U_5.value - inputs.U_1.value) / 4;
  const U_c = inputs.U_1.value - E_a;
  const lambda = inputs.hc.value / E_a;
  return { E_a, U_c, lambda };
}
