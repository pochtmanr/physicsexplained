/**
 * MEDIUM — One joule per kelvin.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  DS: { value: 1, units: "J/K" },
  n: { value: 1, units: "mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
};

export function solve(): Record<string, number> {
  const { DS, n, R, k } = inputs;
  const r = Math.exp(DS.value / (n.value * R.value));
  const p = (10 * DS.value) / (k.value * Math.LN10);
  return { r, p };
}
