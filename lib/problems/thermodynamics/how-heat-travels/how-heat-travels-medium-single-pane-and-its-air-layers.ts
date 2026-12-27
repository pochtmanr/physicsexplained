/**
 * MEDIUM — A single pane and its air layers.
 *
 * A 1.5 m² window of 4 mm glass separates a room at 20 °C from air at −5 °C.
 * The still air on its two faces adds 0.13 and 0.04 m²·K/W. Find the
 * resistance of the glass, the total, the power lost, and the temperature of
 * the inner face of the glass.
 *
 * Steps:
 *   1. R_glass: d/k for one square metre
 *   2. R_total: R_in + R_glass + R_out
 *   3. P: P = AΔT/R_total
 *   4. T_surface: T_in − (P/A) R_in
 */

export const inputs: Record<string, { value: number; units: string }> = {
  A: { value: 1.5, units: "m²" },
  d: { value: 4, units: "mm" },
  k: { value: 0.96, units: "W/(m·K)" },
  R_in: { value: 0.13, units: "m²·K/W" },
  R_out: { value: 0.04, units: "m²·K/W" },
  T_in: { value: 20, units: "°C" },
  T_out: { value: -5, units: "°C" },
};

export function solve(): Record<string, number> {
  const R_glass = inputs.d.value / 1000 / inputs.k.value;
  const R_total = inputs.R_in.value + R_glass + inputs.R_out.value;
  const flux = (inputs.T_in.value - inputs.T_out.value) / R_total;
  const P = inputs.A.value * flux;
  const T_surface = inputs.T_in.value - flux * inputs.R_in.value;
  return { R_glass, R_total, P, T_surface };
}
