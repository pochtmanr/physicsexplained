/**
 * EXAM — In a short film a bead at 303 K does 10 zJ of work on the light trap that pulls it.
 * Is the film running backwards? Energies in zeptojoules (10⁻²¹ J).
 */

export const inputs: Record<string, { value: number; units: string }> = {
  W: { value: 10, units: "zJ" },
  T: { value: 303, units: "K" },
  k: { value: 0.01380649, units: "zJ/K" },
};

export function solve(): Record<string, number> {
  const s = -inputs.W.value / (inputs.k.value * inputs.T.value);
  return { s, ratio: Math.exp(s), p: 1 / (1 + Math.exp(-s)) };
}
