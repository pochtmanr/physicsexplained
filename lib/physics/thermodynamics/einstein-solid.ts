/**
 * Molar heat capacity of a solid element against temperature, from Einstein's
 * model of 1907: every atom is three oscillators of one frequency, whose
 * energy comes in quanta. Used by `EinsteinSolidScene` (dictionary articles
 * dulong-petit-law and molar-heat-capacity). React-free; the iOS port mirrors
 * this file.
 *
 * The model has one number per solid, the Einstein temperature θ. For the
 * three metals it is taken from the Debye temperature of Kittel's table
 * (lead 105 K, copper 343 K, aluminium 428 K) by the usual conversion
 * θ = θ_D · ∛(π/6). For diamond the Debye temperature, fitted near absolute
 * zero, is a poor guide at room temperature, so the fitted θ = 1320 K is used: with it
 * the model gives 6.0 J/(mol·K) at 25 °C, against 6.1 measured.
 */
import { einsteinFactor } from "./equipartition";
import { THREE_R, heatPerMoleOfAtoms, substance } from "./heat-capacity";

/** θ / θ_D when both models are given the same number of modes: ∛(π/6) = 0.806. */
export const EINSTEIN_TO_DEBYE = Math.cbrt(Math.PI / 6);

/** 25 °C in kelvin: the temperature of the measured points. */
export const ROOM_TEMPERATURE = 298.15;

export type EinsteinSolidId = "lead" | "copper" | "aluminium" | "diamond";

export interface EinsteinSolid {
  id: EinsteinSolidId;
  /** Einstein temperature θ, K. */
  theta: number;
  /** Debye temperature the value was converted from, K (none for diamond). */
  debye?: number;
}

/** From the softest lattice to the stiffest. */
export const EINSTEIN_SOLIDS: readonly EinsteinSolid[] = [
  { id: "lead", debye: 105, theta: 105 * EINSTEIN_TO_DEBYE },
  { id: "copper", debye: 343, theta: 343 * EINSTEIN_TO_DEBYE },
  { id: "aluminium", debye: 428, theta: 428 * EINSTEIN_TO_DEBYE },
  { id: "diamond", theta: 1320 },
];

export function einsteinSolid(id: EinsteinSolidId): EinsteinSolid {
  const found = EINSTEIN_SOLIDS.find((s) => s.id === id);
  if (!found) throw new Error(`unknown solid ${id}`);
  return found;
}

/** C / 3R of an Einstein solid at temperature T (K): 0 at T = 0, 1 far above θ. */
export function einsteinRatio(temperature: number, theta: number): number {
  if (!(theta > 0)) throw new RangeError("θ must be positive");
  return einsteinFactor(theta, temperature);
}

/** Molar heat capacity of an Einstein solid, J/(mol·K). */
export function einsteinMolarHeat(temperature: number, theta: number): number {
  return THREE_R * einsteinRatio(temperature, theta);
}

/**
 * Temperature (K) at which an Einstein solid reaches the given share of 3R.
 * The share is a function of T/θ alone, so this is θ times a pure number:
 * 0.5 at T = 0.336 θ, 0.9 at T = 0.885 θ.
 */
export function temperatureForRatio(ratio: number, theta: number): number {
  if (!(ratio > 0 && ratio < 1)) throw new RangeError("the share must lie between 0 and 1");
  let lo = 0;
  let hi = 100 * theta;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (einsteinRatio(mid, theta) < ratio) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Measured molar heat capacity at 25 °C and constant pressure, J/(mol·K), from the site's table of specific heats. */
export function measuredMolarHeat(id: EinsteinSolidId): number {
  return heatPerMoleOfAtoms(substance(id));
}
