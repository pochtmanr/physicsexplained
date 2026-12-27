/**
 * EASY — A gas takes in 750 J of heat and does 320 J of work on its piston.
 * How much does its internal energy change, and by how much does it warm
 * if its heat capacity at constant volume is 20.8 J/K?
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Q: { value: 750, units: "J" },
  W: { value: 320, units: "J" },
  C: { value: 20.8, units: "J/K" },
};

export function solve(): Record<string, number> {
  const dU = inputs.Q.value - inputs.W.value;
  return { dU, dT: dU / inputs.C.value };
}
