/** EXAM — residual entropy of carbon monoxide, from ways to entropy and back. */

export const inputs = {
  R: { value: 8.314, units: "J/(mol·K)" },
  w: { value: 2, units: "" },
  S_m: { value: 4.6, units: "J/(mol·K)" },
  N: { value: 100, units: "" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { R, w, S_m, N } = inputs;
  const random = R.value * Math.log(w.value);
  const ways = Math.exp(S_m.value / R.value);
  return { formula: random, random, ways, powers: N.value * Math.log10(ways) };
}
