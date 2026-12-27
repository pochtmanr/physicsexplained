/**
 * MEDIUM — A tyre reads 220 kPa on the gauge at 10 °C. What does it read at 50 °C?
 */

export const inputs: Record<string, { value: number; units: string }> = {
  g: { value: 220, units: "kPa" },
  A: { value: 101, units: "kPa" },
  T1: { value: 283.15, units: "K" },
  T2: { value: 323.15, units: "K" },
};

export function solve(): Record<string, number> {
  const P1 = inputs.g.value + inputs.A.value;
  const P2 = (P1 * inputs.T2.value) / inputs.T1.value;
  return { P1, P2, g2: P2 - inputs.A.value };
}
