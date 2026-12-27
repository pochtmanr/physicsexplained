/**
 * MEDIUM — Taking air apart.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  n: { value: 1, units: "mol" },
  x: { value: 0.79, units: "" },
  T: { value: 300, units: "K" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const { n, x, T, R } = inputs;
  const DS_mix = -n.value * R.value * (x.value * Math.log(x.value) + (1 - x.value) * Math.log(1 - x.value));
  const W_min = T.value * DS_mix;
  return { DS_mix, W_min };
}
