/**
 * EXAM — Carbon dioxide by counting.
 *
 * Classical count for a straight molecule of three atoms against the measured C_P.
 *
 * Steps:
 *   1. f = 3 + 2 + 2 (3N − 5)
 *   2. C_V = (f/2) R
 *   3. measured C_V = C_P − R
 *   4. share of the four vibrations = (C_V/R − 5/2) / 4
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 3, units: "" },
  C_P: { value: 37.1, units: "J/(mol·K)" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const vibrations = 3 * inputs.N.value - 5;
  const f = 3 + 2 + 2 * vibrations;
  const C_V = inputs.C_P.value - inputs.R.value;
  return {
    f,
    C_classical: (f / 2) * inputs.R.value,
    C_V,
    vib: (100 * (C_V / inputs.R.value - 2.5)) / vibrations,
  };
}
