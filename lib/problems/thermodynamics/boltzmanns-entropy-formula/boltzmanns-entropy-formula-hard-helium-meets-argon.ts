/**
 * HARD — Helium meets argon.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  n_1: { value: 0.5, units: "mol" },
  n_2: { value: 1.5, units: "mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const { n_1, n_2, R } = inputs;
  const total = n_1.value + n_2.value;
  const DS_he = n_1.value * R.value * Math.log(total / n_1.value);
  const DS_ar = n_2.value * R.value * Math.log(total / n_2.value);
  return { DS_he, DS_ar, DS: DS_he + DS_ar };
}
