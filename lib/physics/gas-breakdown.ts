/**
 * Breakdown of air between flat plates: Paschen's curve and the avalanche
 * behind it.
 *
 * Below the crossover of the two formulas: Townsend's condition with the
 * ionisation law α/p = A·exp(−B·p/E), A and B for air, valid for E/p of 450
 * to 7500 V/(kPa·cm). Above it: the fit of measured breakdown voltages in a
 * uniform field in air at 20 °C, V = 6.72·√(pd) + 24.36·pd kV with pd in
 * bar·cm. Both from the NPTEL course "High Voltage Engineering", lecture 6.
 *
 * Units: kPa, cm, V.
 */

/** Ionising collisions per cm and kPa at very strong fields. */
export const AIR_A = 112.5;
/** V/(kPa·cm). */
export const AIR_B = 2737.5;
/** Lowest breakdown voltage of air, V (Wikipedia, "Paschen's law"). */
export const AIR_MINIMUM_VOLTAGE = 327;
/** ln(1 + 1/γ), chosen so that the lowest point of the curve is the measured 327 V. */
export const AIR_L = (AIR_MINIMUM_VOLTAGE * AIR_A) / (Math.E * AIR_B);
/** New electrons freed at the cathode for each ion made in the gas. */
export const AIR_GAMMA = 1 / (Math.exp(AIR_L) - 1);
export const ATMOSPHERE_KPA = 101.325;
/** Where the model has its lowest point, kPa·cm. */
export const MODEL_MINIMUM_PD = (Math.E * AIR_L) / AIR_A;

/** Townsend's breakdown voltage; infinite where the gap is too short for enough collisions. */
export function townsendVoltage(pd: number): number {
  const denominator = Math.log(AIR_A * pd) - Math.log(AIR_L);
  return denominator > 0 ? (AIR_B * pd) / denominator : Infinity;
}

/** Fit of measured voltages for larger pd. */
export function measuredFitVoltage(pd: number): number {
  const bar = pd / 100;
  return 1000 * (6.72 * Math.sqrt(bar) + 24.36 * bar);
}

/** pd at which the two formulas give the same voltage, above the minimum. */
export const CROSSOVER_PD = (() => {
  let lo = 2 * MODEL_MINIMUM_PD;
  let hi = 10;
  for (let i = 0; i < 80; i++) {
    const mid = Math.sqrt(lo * hi);
    if (townsendVoltage(mid) < measuredFitVoltage(mid)) lo = mid;
    else hi = mid;
  }
  return Math.sqrt(lo * hi);
})();

/** Breakdown voltage of air between flat plates, V, for pressure × gap in kPa·cm. */
export function airBreakdownVoltage(pd: number): number {
  return pd < CROSSOVER_PD ? townsendVoltage(pd) : measuredFitVoltage(pd);
}

/** The field across the gap at breakdown, V/m. */
export function airBreakdownField(pressure: number, gapCm: number): number {
  return airBreakdownVoltage(pressure * gapCm) / (gapCm / 100);
}

/** Ionising collisions of one electron per cm along the field. */
export function ionisationCoefficient(voltage: number, pressure: number, gapCm: number): number {
  if (!(voltage > 0)) return 0;
  return AIR_A * pressure * Math.exp((-AIR_B * pressure * gapCm) / voltage);
}

/** Electrons that reach the far plate for each one that starts: e^(αd). */
export function avalancheSize(voltage: number, pressure: number, gapCm: number, x = gapCm): number {
  return Math.exp(ionisationCoefficient(voltage, pressure, gapCm) * x);
}

/** New electrons freed at the cathode by the ions of one avalanche. The discharge keeps itself going from 1 up. */
export function successors(voltage: number, pressure: number, gapCm: number): number {
  return AIR_GAMMA * (avalancheSize(voltage, pressure, gapCm) - 1);
}
