/**
 * EXAM — Where a power station loses work.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Q_h: { value: 1000, units: "MJ" },
  T_h: { value: 810, units: "K" },
  T_c: { value: 300, units: "K" },
  eta: { value: 0.4, units: "" },
};

export function solve(): Record<string, number> {
  const { Q_h, T_h, T_c, eta } = inputs;
  const W = eta.value * Q_h.value;
  const DS = (Q_h.value - W) / T_c.value - Q_h.value / T_h.value;
  const W_lost = T_c.value * DS;
  const share = W / (W + W_lost);
  return { W, DS, W_lost, share };
}
