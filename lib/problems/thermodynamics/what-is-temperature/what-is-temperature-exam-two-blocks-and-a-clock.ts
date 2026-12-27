/**
 * EXAM — Two blocks and a clock.
 *
 * Block A (190 J/K, 90 °C) is pressed against block B (180 J/K, 15 °C)
 * inside insulation. The contact passes 5 W for each kelvin of difference.
 * Find the final temperature, the heat that crosses, the rate constant, and
 * the time for the difference to fall to 1 K.
 *
 * Steps:
 *   1. T_f = (C_A T_A + C_B T_B) / (C_A + C_B)
 *   2. Q = C_A (T_A − T_f)
 *   3. k = G (1/C_A + 1/C_B)
 *   4. t = ln(ΔT₀ / ΔT_end) / k
 */

export const inputs: Record<string, { value: number; units: string }> = {
  C_A: { value: 190, units: "J/K" },
  T_A: { value: 90, units: "°C" },
  C_B: { value: 180, units: "J/K" },
  T_B: { value: 15, units: "°C" },
  G: { value: 5, units: "W/K" },
  dT_end: { value: 1, units: "K" },
};

export function solve(): Record<string, number> {
  const { C_A, T_A, C_B, T_B, G, dT_end } = Object.fromEntries(
    Object.entries(inputs).map(([key, input]) => [key, input.value]),
  );
  const T_f = (C_A * T_A + C_B * T_B) / (C_A + C_B);
  const Q = C_A * (T_A - T_f);
  const k = G * (1 / C_A + 1 / C_B);
  return { T_f, Q, k, t: Math.log((T_A - T_B) / dT_end) / k };
}
