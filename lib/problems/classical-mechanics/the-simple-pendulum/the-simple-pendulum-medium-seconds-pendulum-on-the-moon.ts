/**
 * MEDIUM — Seconds pendulum on the Moon.
 *
 * A clock with a pendulum of length L = 1.000 m keeps correct time on Earth
 * (g_E = 9.80665 m/s²). It is taken to the Moon (g_M = 1.62 m/s²), where its
 * hands still advance by one Earth period per full swing. Find the real time
 * that passes while the clock shows one hour (t_shown = 3600 s).
 *
 * Steps:
 *   1. T_E    = 2*PI*sqrt(L/g_E)        — period on Earth
 *   2. T_M    = 2*PI*sqrt(L/g_M)        — period on the Moon
 *   3. t_real = t_shown * (T_M / T_E)   — real time for one shown hour
 */

import { smallAnglePeriod } from "@/lib/physics/pendulum";

export const inputs: Record<string, { value: number; units: string }> = {
  L: { value: 1.0, units: "m" },
  g_E: { value: 9.80665, units: "m/s²" },
  g_M: { value: 1.62, units: "m/s²" },
  t_shown: { value: 3600, units: "s" },
};

export function solve(): Record<string, number> {
  const L = inputs.L.value;
  const g_E = inputs.g_E.value;
  const g_M = inputs.g_M.value;
  const t_shown = inputs.t_shown.value;

  // Step 1: period on Earth, which is also what the hands advance per swing
  const T_E = smallAnglePeriod(L, g_E);

  // Step 2: period on the Moon
  const T_M = smallAnglePeriod(L, g_M);

  // Step 3: the swings that make up one shown hour, each now lasting T_M
  const swings = t_shown / T_E;
  const t_real = swings * T_M;

  return { T_E, T_M, swings, t_real };
}
