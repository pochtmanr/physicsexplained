/**
 * HARD — A clock loses time in Cayenne (after Richer, 1672).
 *
 * A pendulum clock keeps perfect time in Paris (g_P = 9.8093 m/s²). Near the
 * equator, with the same pendulum length, it loses t_lost = 150 s per day:
 * in t_day = 86400 s of true time it shows only 86250 s.
 *
 * Steps:
 *   1. ratio = T_C / T_P = t_day / (t_day - t_lost)   — ratio of periods
 *   2. g_C   = g_P / ratio²                           — local gravity
 *   3. dL    = 1000 * L * (1 - g_C / g_P)             — shortening, in mm,
 *              of a pendulum of length L = 0.994 m
 */

import { smallAnglePeriod } from "@/lib/physics/pendulum";

export const inputs: Record<string, { value: number; units: string }> = {
  g_P: { value: 9.8093, units: "m/s²" },
  t_day: { value: 86400, units: "s" },
  t_lost: { value: 150, units: "s" },
  L: { value: 0.994, units: "m" },
};

export function solve(): Record<string, number> {
  const g_P = inputs.g_P.value;
  const t_day = inputs.t_day.value;
  const t_lost = inputs.t_lost.value;
  const L = inputs.L.value;

  // Step 1: the same true day holds fewer, longer swings
  const ratio = t_day / (t_day - t_lost);

  // Step 2: T ∝ 1/sqrt(g) at fixed length
  const g_C = g_P / (ratio * ratio);

  // Step 3: restoring the Paris period needs L_new / L = g_C / g_P
  const L_new = (L * g_C) / g_P;
  const dL = 1000 * (L - L_new);

  // Forward-check: the shortened pendulum at g_C must match the Paris period
  const T_P = smallAnglePeriod(L, g_P);
  const T_fixed = smallAnglePeriod(L_new, g_C);

  return { ratio, g_C, L_new, dL, T_P, T_fixed };
}
