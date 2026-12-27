/**
 * FIG.05 PHASE CHANGES AND LATENT HEAT — Joseph Black's two glasses, the
 * fraction of supercooled water that freezes, and the clock of a heating curve.
 *
 * Black's experiment (Lectures on the Elements of Chemistry, ed. J. Robison,
 * 1803; excerpt in W. F. Magie, A Source Book in Physics, 1935): two thin glass
 * globes 4 inches across hang 18 inches apart in a large hall at 47 °F. One
 * holds 5 ounces of water at 33 °F, the other 5 ounces of ice. The water
 * reaches 40 °F in half an hour. The ice is melted and at 40 °F after ten and
 * a half hours, 21 half-hours. Black reasoned: 21 × 7 = 147 degrees received,
 * 8 of them show on the thermometer, so about 139 were absorbed in melting.
 *
 * React-free. Temperatures of the Black model are in °F, as he recorded them.
 */

import { C_WATER, L_FUSION } from "./phase-change";

// ── Black's record ──────────────────────────────────────────────────────────

/** Air temperature in the hall, °F. */
export const BLACK_ROOM_F = 47;
/** Water glass at the start, °F. */
export const BLACK_WATER_START_F = 33;
/** Temperature both glasses were followed to, °F. */
export const BLACK_END_F = 40;
/** Time the water glass took, minutes. */
export const BLACK_WATER_MINUTES = 30;
/** Time the ice glass took, minutes (ten and a half hours). */
export const BLACK_ICE_MINUTES = 630;
/** Melting point of ice, °F. */
export const MELT_F = 32;

/** Kelvin per Fahrenheit degree. */
export const K_PER_F = 5 / 9;

export function fahrenheitToCelsius(f: number): number {
  return (f - 32) * K_PER_F;
}

/**
 * Black's own arithmetic: the heat the ice glass received, counted in degrees
 * Fahrenheit of an equal mass of water, less the rise that shows.
 *
 * @returns degrees of heat that became latent (139 for his numbers)
 */
export function blackLatentDegrees(
  halfHours = BLACK_ICE_MINUTES / BLACK_WATER_MINUTES,
  risePerHalfHourF = BLACK_END_F - BLACK_WATER_START_F,
  finalRiseF = BLACK_END_F - MELT_F,
): number {
  return halfHours * risePerHalfHourF - finalRiseF;
}

/** A latent heat given as "degrees Fahrenheit of water", in J/kg. */
export function degreesOfWaterToJoulesPerKg(degreesF: number): number {
  return degreesF * K_PER_F * C_WATER;
}

/** The modern latent heat of fusion as Black would state it: about 143.6 °F of water. */
export const L_FUSION_DEGREES_F = L_FUSION / (C_WATER * K_PER_F);

// ── A model of the two glasses ──────────────────────────────────────────────

/**
 * Rate constant of the water glass, per minute, from Newton's law of cooling
 * and Black's two readings: (47 − 40)/(47 − 33) = 1/2 in 30 minutes, so the
 * gap to the room halves every half-hour.
 */
export const WATER_GLASS_RATE =
  Math.log((BLACK_ROOM_F - BLACK_WATER_START_F) / (BLACK_ROOM_F - BLACK_END_F)) / BLACK_WATER_MINUTES;

/** Temperature of the water glass after `minutes` in a room at `roomF`, °F. */
export function waterGlassTemperature(minutes: number, roomF = BLACK_ROOM_F, startF = BLACK_WATER_START_F): number {
  return roomF + (startF - roomF) * Math.exp(-WATER_GLASS_RATE * Math.max(0, minutes));
}

/** Minutes melted water needs to warm from 32 °F to `targetF` in a room at `roomF`. */
export function warmUpMinutes(roomF: number, targetF = BLACK_END_F): number {
  if (roomF <= targetF) return Infinity;
  return Math.log((roomF - MELT_F) / (roomF - targetF)) / WATER_GLASS_RATE;
}

/**
 * Rate constant of the ice glass while ice remains, per minute. It is FITTED:
 * chosen so that, with the modern latent heat, the model takes Black's 630
 * minutes in his 47 °F hall. It comes out at about 0.69 of the water glass's,
 * which is plausible (a lump of ice touches less of the glass than stirred
 * water does, and Black did not stir it), but it is not a measurement.
 */
export const ICE_GLASS_RATE =
  L_FUSION_DEGREES_F /
  ((BLACK_ROOM_F - MELT_F) * (BLACK_ICE_MINUTES - warmUpMinutes(BLACK_ROOM_F)));

/** Minutes for the ice to melt completely in a room at `roomF` (> 32). */
export function meltMinutes(roomF: number): number {
  if (roomF <= MELT_F) return Infinity;
  return L_FUSION_DEGREES_F / (ICE_GLASS_RATE * (roomF - MELT_F));
}

export interface IceGlassState {
  /** Temperature in the glass, °F. */
  tempF: number;
  /** Fraction of the ice already melted, 0 to 1. */
  melted: number;
  /** Heat received so far, in degrees Fahrenheit of the same mass of water. */
  heatDegrees: number;
}

/** State of the ice glass after `minutes` in a room at `roomF`. */
export function iceGlassState(minutes: number, roomF = BLACK_ROOM_F): IceGlassState {
  const t = Math.max(0, minutes);
  const tMelt = meltMinutes(roomF);
  if (t <= tMelt) {
    const melted = tMelt === Infinity ? 0 : t / tMelt;
    return { tempF: MELT_F, melted, heatDegrees: melted * L_FUSION_DEGREES_F };
  }
  const tempF = roomF + (MELT_F - roomF) * Math.exp(-WATER_GLASS_RATE * (t - tMelt));
  return { tempF, melted: 1, heatDegrees: L_FUSION_DEGREES_F + (tempF - MELT_F) };
}

// ── Supercooling ────────────────────────────────────────────────────────────

/**
 * Fraction of supercooled water that freezes when it is seeded and no heat
 * leaves: the latent heat of the part that freezes warms everything to 0 °C,
 * so f·L_f = c·ΔT. Uses the specific heat of liquid water for the whole mass.
 *
 * @param supercoolingK degrees below 0 °C (≥ 0)
 * @returns fraction frozen, at most 1 (reached near 80 K, far beyond what water allows)
 */
export function frozenFraction(supercoolingK: number): number {
  if (supercoolingK <= 0) return 0;
  return Math.min(1, (C_WATER * supercoolingK) / L_FUSION);
}

/** Heat that must still leave 1 kg of the slush at 0 °C before it is all ice, J. */
export function heatLeftToFreeze(supercoolingK: number, massKg = 1): number {
  return massKg * L_FUSION * (1 - frozenFraction(supercoolingK));
}

// ── Heating at constant power ───────────────────────────────────────────────

/** Seconds a heater of `powerW` needs to deliver `heatJ`, with no losses. */
export function heatingSeconds(heatJ: number, powerW: number): number {
  if (powerW <= 0) throw new RangeError("power must be positive");
  return heatJ / powerW;
}
