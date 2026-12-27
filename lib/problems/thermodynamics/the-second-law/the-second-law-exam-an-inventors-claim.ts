/**
 * EXAM — An inventor claims 1400 J of work from 2000 J of heat, between 800 K and 320 K.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Qh: { value: 2000, units: "J" },
  W: { value: 1400, units: "J" },
  Th: { value: 800, units: "K" },
  Tc: { value: 320, units: "K" },
};

export function solve(): Record<string, number> {
  const Qc = inputs.Qh.value - inputs.W.value;
  const dS = -inputs.Qh.value / inputs.Th.value + Qc / inputs.Tc.value;
  return { Qc, dS, Wmax: inputs.Qh.value * (1 - inputs.Tc.value / inputs.Th.value) };
}
