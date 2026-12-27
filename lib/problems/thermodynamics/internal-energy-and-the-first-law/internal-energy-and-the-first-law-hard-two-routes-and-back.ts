/**
 * HARD — A gas goes from A to B by one route, then by another, then returns.
 * Route 1: Q = 800 J, W = 300 J. Route 2: 150 J of work done on the gas.
 * Return: 620 J of heat leaves. Find ΔU, Q on route 2 and W on the return.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Q1: { value: 800, units: "J" },
  W1: { value: 300, units: "J" },
  Won: { value: 150, units: "J" },
  Qout: { value: 620, units: "J" },
};

export function solve(): Record<string, number> {
  const dU = inputs.Q1.value - inputs.W1.value;
  return { dU, Q2: dU - inputs.Won.value, W3: -inputs.Qout.value + dU };
}
