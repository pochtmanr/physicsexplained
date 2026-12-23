/**
 * CHALLENGE — A path known nine times in ten.
 *
 * A record lets the experimenter name the slit correctly with chance w = 0.90.
 *
 * Steps:
 *   1. D: w = (1 + D)/2, so D = 2w − 1
 *   2. V: √(1 − D²), the best contrast left
 *   3. ratio: P_min/P_max = (1 − V)/(1 + V)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  w: { value: 0.9, units: "" },
};

export function solve(): Record<string, number> {
  const D = 2 * inputs.w.value - 1;
  const V = Math.sqrt(1 - D ** 2);
  return { D, V, ratio: (1 - V) / (1 + V) };
}
