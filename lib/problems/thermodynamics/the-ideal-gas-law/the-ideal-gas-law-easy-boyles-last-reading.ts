/**
 * EASY — Boyle's 25th reading of 1662 set beside his law. Lengths in inches, pressures in inches of mercury.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  L1: { value: 12, units: "in" },
  L2: { value: 3, units: "in" },
  A: { value: 29.125, units: "inHg" },
  h: { value: 88.4375, units: "inHg" },
};

export function solve(): Record<string, number> {
  const P = inputs.h.value + inputs.A.value;
  const Pb = (inputs.A.value * inputs.L1.value) / inputs.L2.value;
  return { P, Pb, off: 100 * (P / Pb - 1) };
}
