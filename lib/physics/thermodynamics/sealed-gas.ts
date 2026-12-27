/**
 * FIG.08 — gas sealed off from heat: rising air and the cloud base, Joule's
 * free expansion of 1845, the speed of sound.
 *
 * Sign convention: ΔU = Q − W. SI units unless a name says otherwise.
 */

import { g_SI } from "@/lib/physics/constants";
import { DIATOMIC, R_GAS } from "./calorimetry";
import { vapourPressure } from "./phase-diagram";
import { DRY_ADIABATIC_LAPSE_RATE } from "./processes";

const ZERO_C = 273.15;
/** Molar mass of dry air, kg/mol. */
export const AIR_MOLAR_MASS = 0.0289647;
const CV_AIR = R_GAS / (DIATOMIC.gamma - 1);

// ── Rising air ───────────────────────────────────────────────────────────────

/** Cooling of rising unsaturated air from first principles: Γ = Mg/C_P, K per km. */
export function dryLapseRate(molarMass = AIR_MOLAR_MASS, gamma: number = DIATOMIC.gamma): number {
  const cp = (gamma * R_GAS) / (gamma - 1);
  return ((molarMass * g_SI) / cp) * 1000;
}

/** Fall of the dew point of rising air, K per km. */
export const DEW_POINT_LAPSE_RATE = 1.8;
/** Cooling of rising air inside a cloud, K per km: a round value for mild weather. */
export const CLOUD_LAPSE_RATE = 6;
/** Height over which the pressure falls by a factor e, km. */
const SCALE_HEIGHT_KM = 8.4;

/** Dew point, °C, of air at `celsius` with relative humidity `rh` (0–1). Valid above 0 °C. */
export function dewPoint(celsius: number, rh: number): number {
  if (!(rh > 0 && rh <= 1)) throw new RangeError("relative humidity must be in (0, 1]");
  const target = rh * vapourPressure("water", celsius + ZERO_C);
  let low = ZERO_C;
  let high = celsius + ZERO_C;
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (vapourPressure("water", mid) < target) low = mid;
    else high = mid;
  }
  return (low + high) / 2 - ZERO_C;
}

/** Height at which rising air meets its dew point, km (Espy: 125 m per kelvin of spread). */
export function cloudBaseKm(surfaceC: number, dewPointC: number): number {
  return Math.max(0, surfaceC - dewPointC) / (DRY_ADIABATIC_LAPSE_RATE - DEW_POINT_LAPSE_RATE);
}

export interface RisingAir {
  /** Temperature of the air, °C. */
  temperature: number;
  /** Its dew point, °C. Equal to the temperature inside the cloud. */
  dewPoint: number;
  /** Temperature it would have if nothing condensed, °C. */
  dry: number;
  /** Cooling rate at this height, K/km. */
  rate: number;
  /** Volume compared with the volume at the ground. */
  volume: number;
  condensing: boolean;
}

/** Air lifted `km` from the ground, where it had `surfaceC` and `surfaceDewC`. */
export function risingAir(surfaceC: number, surfaceDewC: number, km: number): RisingAir {
  const base = cloudBaseKm(surfaceC, surfaceDewC);
  const dry = surfaceC - DRY_ADIABATIC_LAPSE_RATE * km;
  const condensing = km >= base;
  const temperature = condensing
    ? surfaceC - DRY_ADIABATIC_LAPSE_RATE * base - CLOUD_LAPSE_RATE * (km - base)
    : dry;
  return {
    temperature,
    dewPoint: condensing ? temperature : surfaceDewC - DEW_POINT_LAPSE_RATE * km,
    dry,
    rate: condensing ? CLOUD_LAPSE_RATE : DRY_ADIABATIC_LAPSE_RATE,
    volume: ((temperature + ZERO_C) / (surfaceC + ZERO_C)) * Math.exp(km / SCALE_HEIGHT_KM),
    condensing,
  };
}

// ── Sound ────────────────────────────────────────────────────────────────────

/** Speed of sound √(γRT/M), m/s. With γ = 1 it is Newton's isothermal value. */
export function gasSoundSpeed(gamma: number, tempK: number, molarMass = AIR_MOLAR_MASS): number {
  return Math.sqrt((gamma * R_GAS * tempK) / molarMass);
}

// ── Joule's free expansion ───────────────────────────────────────────────────

/** Van der Waals attraction of air, Pa·m⁶/mol² (nitrogen 0.1370, oxygen 0.1382). */
export const AIR_ATTRACTION = 0.137;

const CUBIC_INCH = 0.0254 ** 3;

/** Joule's apparatus (Phil. Mag. 26, 369, 1845), in SI units. */
export const JOULE_1845 = {
  /** Volume of the full vessel, 136.5 cubic inches. */
  v1: 136.5 * CUBIC_INCH,
  /** Volume of the empty vessel, 134 cubic inches. */
  v2: 134 * CUBIC_INCH,
  /** Pressure of the dry air, about 22 atmospheres. */
  p1: 22 * 101_325,
  /** Water in the can, 16½ lb. */
  water: 16.5 * 0.45359237,
  /** Temperature of the run, about 61 °F. */
  t0: 289,
  /** Smallest step he could read on his thermometer, 1/200 °F, in kelvin. */
  step: 1 / 200 / 1.8,
} as const;

/** Specific heat of water, J/(kg·K). */
const C_WATER = 4186;

/** Amount of air in the full vessel, mol. */
export function jouleMoles(): number {
  return (JOULE_1845.p1 * JOULE_1845.v1) / (R_GAS * JOULE_1845.t0);
}

/**
 * Temperature change of a gas that expands freely from v1 to v2 with no heat
 * exchanged: C_V ΔT = −a·n(1/v1 − 1/v2). Zero for an ideal gas (a = 0).
 */
export function freeExpansionCooling(a: number, cv: number, n: number, v1: number, v2: number): number {
  return (-a * n * (1 / v1 - 1 / v2)) / cv;
}

export interface JouleResult {
  /** Change of the gas if it exchanged no heat, K. */
  gas: number;
  /** Change of the water once gas and water agree, K. */
  water: number;
  /** The same in readable steps of Joule's thermometer. */
  steps: number;
}

/** Outcome of the experiment with `waterKg` of water around the vessels. The metal is left out. */
export function jouleResult(a: number, waterKg: number = JOULE_1845.water): JouleResult {
  const n = jouleMoles();
  const { v1, v2, step } = JOULE_1845;
  const gas = freeExpansionCooling(a, CV_AIR, n, v1, v1 + v2);
  const cGas = n * CV_AIR;
  const water = (gas * cGas) / (cGas + waterKg * C_WATER);
  return { gas, water, steps: Math.abs(water) / step };
}

/** Schedule of the run in scene seconds: tap shut, gas rushing, temperatures settling. */
export const JOULE_RUN = { open: 0.8, rush: 2.6, settle: 0.9, duration: 9 } as const;

export interface JouleState {
  /** 0 while the tap is shut, 1 when the pressures are equal. */
  rush: number;
  t1: number;
  /** Temperature in the second vessel, K; null while it is empty. */
  t2: number | null;
  p1: number;
  p2: number;
  /** Change of the water, K. */
  water: number;
}

/**
 * The state at scene time t. During the rush no heat reaches the water: the
 * gas left behind expands adiabatically and cools, and the gas that arrives
 * is hotter by what the first lost. Then both settle to the water's
 * temperature. The effect of attraction is added as a common shift.
 */
export function jouleStateAt(t: number, a: number, waterKg: number = JOULE_1845.water): JouleState {
  const { v1, v2, p1: P, t0 } = JOULE_1845;
  const s = Math.min(1, Math.max(0, (t - JOULE_RUN.open) / JOULE_RUN.rush));
  const rush = 1 - (1 - s) ** 2;
  if (rush === 0) return { rush, t1: t0, t2: null, p1: P, p2: 0, water: 0 };
  const result = jouleResult(a, waterKg);
  const pEnd = (P * v1) / (v1 + v2);
  const p1 = P - rush * (P - pEnd);
  const p2 = ((P - p1) * v1) / v2;
  const hot1 = t0 * (p1 / P) ** (1 - 1 / DIATOMIC.gamma);
  const n1 = (p1 * v1) / hot1;
  const n2 = (P * v1) / t0 - n1;
  const hot2 = (p2 * v2) / n2;
  const fade = Math.exp(-Math.max(0, t - JOULE_RUN.open - JOULE_RUN.rush) / JOULE_RUN.settle);
  const shift = result.gas * rush * fade + result.water * (1 - fade);
  return {
    rush,
    t1: t0 + (hot1 - t0) * fade + shift,
    t2: t0 + (hot2 - t0) * fade + shift,
    p1,
    p2,
    water: result.water * (1 - fade),
  };
}
