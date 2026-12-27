/**
 * CHALLENGE — A Clausius violator carries the waste heat of an ordinary engine back
 * to the hot side. The engine takes 1200 J at 600 K and is 35 % efficient.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Qh: { value: 1200, units: "J" },
  eta: { value: 0.35, units: "" },
  Th: { value: 600, units: "K" },
};

export function solve(): Record<string, number> {
  const W = inputs.eta.value * inputs.Qh.value;
  const Qc = inputs.Qh.value - W;
  const net = Qc - inputs.Qh.value; // J gained by the hot reservoir
  return { W, Qc, net, dS: net / inputs.Th.value };
}
