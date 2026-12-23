/**
 * EASY — The fringes behind two slits in copper foil.
 *
 * Jönsson (1961): 50 kV electrons, slits 2.0 µm apart, pattern formed 0.35 m
 * behind them, then enlarged.
 *
 * Steps:
 *   1. dy: Δy = λL/d (pm · m / µm = µm)
 *   2. image: Y = M·Δy, in mm
 */

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 5.36, units: "pm" },
  L: { value: 0.35, units: "m" },
  d: { value: 2.0, units: "µm" },
  M: { value: 100, units: "" },
};

export function solve(): Record<string, number> {
  const dy = (inputs.lambda.value * inputs.L.value) / inputs.d.value;
  return { dy, image: (inputs.M.value * dy) / 1000 };
}
