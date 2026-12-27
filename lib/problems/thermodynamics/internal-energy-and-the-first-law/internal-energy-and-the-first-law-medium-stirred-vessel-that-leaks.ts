/**
 * MEDIUM — A paddle does 5.0 kJ of work on 2.0 kg of water while 1.2 kJ leaks out as heat.
 * What is W for the water, how much does U change, and how much does it warm?
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Ws: { value: 5, units: "kJ" },
  Ql: { value: 1.2, units: "kJ" },
  m: { value: 2, units: "kg" },
  c: { value: 4186, units: "J/(kg·K)" },
};

export function solve(): Record<string, number> {
  const W = -inputs.Ws.value;
  const dU = -inputs.Ql.value - W;
  return { W, dU, dT: (dU * 1000) / (inputs.m.value * inputs.c.value) };
}
