/**
 * CHALLENGE — Turning of a Foucault pendulum's plane of swing.
 *
 * Steps:
 *   1. T_F = T_day / sin(latitude)
 *   2. rate = 360° / T_F
 */

export const inputs: Record<string, { value: number; units: string }> = {
  T_day: { value: 23.93, units: "h" },
  lat: { value: 0.8526, units: "rad" },
};

export function solve(): Record<string, number> {
  const { T_day, lat } = { T_day: inputs.T_day.value, lat: inputs.lat.value };
  // Only the vertical part of the Earth's rotation, Ω sin(latitude), turns the ground under the pendulum.
  const vertical = ((2 * Math.PI) / T_day) * Math.sin(lat);
  const T_F = (2 * Math.PI) / vertical;
  const rate = 360 / T_F;
  return { T_F, rate };
}
