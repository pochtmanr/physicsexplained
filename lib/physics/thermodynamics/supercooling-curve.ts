/**
 * Dictionary figure of wave 1, set 4 (supercooling): the cooling curve of a
 * glass of water in a freezer, with and without supercooling.
 *
 * A lumped model: the water is at one temperature throughout and loses heat
 * to the freezer at a rate proportional to the temperature difference
 * (Newton's law of cooling), with one time constant. Three stages:
 *  1. liquid water cools exponentially towards the freezer's temperature;
 *  2. when ice first forms at `nucleationC` (0 °C if the water does not
 *     supercool), the fraction c·ΔT/L_f freezes at once and the latent heat
 *     brings everything back to 0 °C; the rest freezes at 0 °C as fast as
 *     heat can leave;
 *  3. the ice cools towards the freezer's temperature.
 * The time constant is an assumption, stated in the guide. React-free, SI
 * except that temperatures are in °C and times in minutes. Mirrored on iOS.
 */

import { C_ICE, C_WATER, L_FUSION } from "./phase-change";
import { frozenFraction } from "./latent-heat";

/** Time constant of the liquid sample in the freezer, minutes (assumed). */
export const SAMPLE_TAU_MIN = 40;

export interface FreezeRunInput {
  /** Temperature of the water when it goes into the freezer, °C (> 0). */
  startC: number;
  /** Temperature inside the freezer, °C (< 0). */
  freezerC: number;
  /** Temperature at which the first ice forms, °C (≤ 0). 0 means no supercooling. */
  nucleationC: number;
  /** Time constant of the liquid, minutes. */
  tauMin?: number;
}

export interface FreezeRun {
  input: Required<FreezeRunInput>;
  /** False when the water never gets cold enough for ice to start: it stays liquid at the freezer's temperature. */
  freezes: boolean;
  /** Minutes until the water first reaches 0 °C. */
  reachesZeroMin: number;
  /** Minutes until the first ice forms; Infinity if it never does. */
  nucleationMin: number;
  /** Fraction that freezes in the jump back to 0 °C. */
  jumpFraction: number;
  /** Minutes until the last water has frozen; Infinity if it never does. */
  allIceMin: number;
}

/** Minutes for a body with time constant `tau` to cool from `from` to `to` in surroundings at `env`. */
function coolingMinutes(from: number, to: number, env: number, tau: number): number {
  return tau * Math.log((from - env) / (to - env));
}

/** The landmarks of one run. */
export function freezeRun(inputRaw: FreezeRunInput): FreezeRun {
  const input = { tauMin: SAMPLE_TAU_MIN, ...inputRaw, nucleationC: Math.min(0, inputRaw.nucleationC) };
  const { startC, freezerC, nucleationC, tauMin } = input;
  if (!(startC > 0) || !(freezerC < 0) || !(tauMin > 0)) {
    throw new RangeError("start must be above 0 °C, the freezer below it and the time constant positive");
  }
  const reachesZeroMin = coolingMinutes(startC, 0, freezerC, tauMin);
  if (nucleationC <= freezerC) {
    return { input, freezes: false, reachesZeroMin, nucleationMin: Infinity, jumpFraction: 0, allIceMin: Infinity };
  }
  const nucleationMin = coolingMinutes(startC, nucleationC, freezerC, tauMin);
  const jumpFraction = frozenFraction(-nucleationC);
  // At 0 °C the sample loses (c/τ)·(0 − T_freezer) per kilogram and minute.
  const plateauMin = (tauMin * L_FUSION * (1 - jumpFraction)) / (C_WATER * -freezerC);
  return { input, freezes: true, reachesZeroMin, nucleationMin, jumpFraction, allIceMin: nucleationMin + plateauMin };
}

/** Temperature of the sample `minutes` after it went in, °C. */
export function sampleTemperature(run: FreezeRun, minutes: number): number {
  const { startC, freezerC, tauMin } = run.input;
  const t = Math.max(0, minutes);
  if (t < run.nucleationMin) return freezerC + (startC - freezerC) * Math.exp(-t / tauMin);
  if (t <= run.allIceMin) return 0;
  const tauIce = (tauMin * C_ICE) / C_WATER;
  return freezerC + (0 - freezerC) * Math.exp(-(t - run.allIceMin) / tauIce);
}

/** Fraction of the sample that is ice `minutes` after it went in, 0 to 1. */
export function sampleIceFraction(run: FreezeRun, minutes: number): number {
  if (!run.freezes || minutes < run.nucleationMin) return 0;
  if (minutes >= run.allIceMin) return 1;
  const plateau = run.allIceMin - run.nucleationMin;
  return run.jumpFraction + (1 - run.jumpFraction) * ((minutes - run.nucleationMin) / plateau);
}
