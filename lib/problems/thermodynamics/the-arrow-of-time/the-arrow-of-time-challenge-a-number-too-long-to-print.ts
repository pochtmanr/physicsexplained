/**
 * CHALLENGE — One mole of gas doubles its volume. The odds against its going back are a
 * number with D digits. How high is the stack of paper it would fill?
 */

export const inputs: Record<string, { value: number; units: string }> = {
  R: { value: 8.314462618, units: "J/(mol·K)" },
  k: { value: 1.380649e-23, units: "J/K" },
  d: { value: 5000, units: "" },
  h: { value: 0.0001, units: "m" },
  ly: { value: 9461000000000000.0, units: "m" },
};

export function solve(): Record<string, number> {
  const dS = inputs.R.value * Math.LN2;
  const digits = dS / inputs.k.value / Math.LN10;
  return { dS, digits, height: ((digits / inputs.d.value) * inputs.h.value) / inputs.ly.value };
}
