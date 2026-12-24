/**
 * CHALLENGE — What an aether stream would do to light on Fizeau's path.
 *
 * Steps:
 *   1. one_way: L/(c − u) − L/c
 *   2. round: L/(c − u) + L/(c + u) − 2L/c
 *   3. ratio: that over 2L/c
 */

export const inputs = {
  L: { value: 8633, units: "m" },
  u: { value: 29.8, units: "km/s" },
  c: { value: 299792, units: "km/s" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const L = inputs.L.value;
  const u = inputs.u.value * 1000;
  const c = inputs.c.value * 1000;
  // Differences written out, so that nothing is lost in subtracting nearly equal times.
  const one_way = (L * u) / (c * (c - u));
  const round = one_way - (L * u) / (c * (c + u));
  return { one_way: one_way * 1e9, round: round * 1e12, ratio: (round / ((2 * L) / c)) * 1e8 };
}
