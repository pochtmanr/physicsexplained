/**
 * FIG.01 WHAT IS TEMPERATURE? Maths for the four figures of the page.
 *
 *   1. The air thermoscope: the height of the water column from the gas law
 *      and the weight of the column, so it answers to temperature AND to the
 *      pressure of the atmosphere.
 *   2. Thermal expansion and the liquid-in-glass thermometer: how far the
 *      thread moves per kelvin for a given bulb, bore and liquid.
 *   3. Landmarks on the temperature scales.
 *   4. Two blocks in contact, with or without a leak to the room: the exact
 *      solution of the two coupled linear equations.
 *
 * SI units unless a name says otherwise. No React.
 */

import { g_SI } from "@/lib/physics/constants";
import { ABSOLUTE_ZERO_C } from "./thermometry";

/** One standard atmosphere, Pa (exact, by definition). */
export const STANDARD_ATMOSPHERE = 101325;

/** Density of water at 20 °C, kg/m³. */
export const WATER_DENSITY_20C = 998.2;

// ── 1. The air thermoscope ─────────────────────────────────────────────────

/** An inverted bulb on an open neck that stands in a dish of water. */
export interface Thermoscope {
  /** Volume of the bulb, m³. */
  bulbVolume: number;
  /** Inner cross-section of the neck, m². */
  neckArea: number;
  /** Length of the neck from the dish surface to the bulb, m. */
  neckLength: number;
  /** Height of the water column at the reference state, m. */
  refHeight: number;
  /** Reference temperature, K, and outside pressure, Pa. */
  refTemperature: number;
  refPressure: number;
}

/**
 * The instrument drawn in FIG.01a: a 4 cm bulb on a 40 cm neck of 6 mm bore,
 * filled so that the column stands at mid-neck at 20 °C and 1013 hPa (a
 * round value a slider can reach, 0.25 hPa below one standard atmosphere).
 * The sizes are chosen for the figure; no historical instrument
 * is being reproduced.
 */
export const THERMOSCOPE: Thermoscope = {
  bulbVolume: (4 / 3) * Math.PI * 0.02 ** 3,
  neckArea: Math.PI * 0.003 ** 2,
  neckLength: 0.4,
  refHeight: 0.2,
  refTemperature: 293.15,
  refPressure: 101300,
};

/** Pressure of a water column of height `h`, Pa. */
export function waterColumnPressure(h: number): number {
  return WATER_DENSITY_20C * g_SI * h;
}

/** Volume of the trapped air when the column stands at height `h`, m³. */
export function thermoscopeGasVolume(scope: Thermoscope, h: number): number {
  return scope.bulbVolume + scope.neckArea * (scope.neckLength - h);
}

/** The constant nR of the trapped air, J/K, fixed by the reference state. */
export function thermoscopeGasConstant(scope: Thermoscope): number {
  const p = scope.refPressure - waterColumnPressure(scope.refHeight);
  return (p * thermoscopeGasVolume(scope, scope.refHeight)) / scope.refTemperature;
}

export interface ThermoscopeState {
  /** Column height above the dish, m, kept inside the neck. */
  height: number;
  /** The height the equations give before that limit is applied, m. */
  rawHeight: number;
  /** Pressure of the trapped air, Pa. */
  gasPressure: number;
  /** "low": air escapes through the dish. "high": water reaches the bulb. */
  limit: "low" | "high" | null;
}

/**
 * Where the column stands at air temperature `tK` and outside pressure `pAtm`.
 *
 * Two conditions hold at once. The trapped air obeys the gas law,
 * P_gas · V_gas = nR · T, and the column hangs from the pressure difference,
 * P_gas = P_atm − ρ g h. With V_gas = V_bulb + A (L − h) this is a quadratic
 * in h; the smaller root is the physical one (positive gas pressure and
 * volume). The air is treated as dry and the water's density as constant.
 */
export function thermoscopeColumn(scope: Thermoscope, tK: number, pAtm: number): ThermoscopeState {
  if (tK <= 0) throw new RangeError("temperature must be positive (kelvin)");
  if (pAtm <= 0) throw new RangeError("pressure must be positive");
  const a = WATER_DENSITY_20C * g_SI;
  const v0 = scope.bulbVolume + scope.neckArea * scope.neckLength;
  const k = thermoscopeGasConstant(scope) * tK;
  const qa = a * scope.neckArea;
  const qb = pAtm * scope.neckArea + a * v0;
  const qc = pAtm * v0 - k;
  const rawHeight = (qb - Math.sqrt(qb * qb - 4 * qa * qc)) / (2 * qa);
  const limit = rawHeight < 0 ? "low" : rawHeight > scope.neckLength ? "high" : null;
  const height = Math.min(Math.max(rawHeight, 0), scope.neckLength);
  // At a limit the gas is no longer sealed by a free column: with the column
  // gone it is open to the atmosphere through the dish.
  const gasPressure = limit === "low" ? pAtm : pAtm - a * height;
  return { height, rawHeight, gasPressure, limit };
}

/**
 * The temperature an observer would read from column height `h` if the scale
 * had been marked at the reference pressure: the temperature that puts the
 * column at `h` when the atmosphere is at `scope.refPressure`. It equals the
 * true temperature only while the weather does not change.
 */
export function thermoscopeApparentTemperature(scope: Thermoscope, h: number): number {
  const p = scope.refPressure - waterColumnPressure(h);
  return (p * thermoscopeGasVolume(scope, h)) / thermoscopeGasConstant(scope);
}

// ── 2. Thermal expansion and the liquid-in-glass thermometer ───────────────

/** Change of length ΔL = α L ΔT, for a small fractional change. */
export function linearExpansion(length: number, alpha: number, deltaT: number): number {
  return alpha * length * deltaT;
}

/** Change of volume ΔV = β V ΔT, for a small fractional change. */
export function volumeExpansion(volume: number, beta: number, deltaT: number): number {
  return beta * volume * deltaT;
}

/** For a solid that expands alike in all directions, β = 3α to first order. */
export function volumeCoefficientFromLinear(alpha: number): number {
  return 3 * alpha;
}

/** Linear expansion coefficients near 20 °C, 1/K. */
export const LINEAR_EXPANSION = {
  /** Ordinary (soda-lime) glass. */
  glass: 8.5e-6,
  steel: 12e-6,
  aluminium: 23.1e-6,
  invar: 1.2e-6,
} as const;

export type ThermometerLiquidKey = "mercury" | "ethanol";

export interface ThermometerLiquid {
  key: ThermometerLiquidKey;
  /** Volume expansion coefficient near 20 °C, 1/K. */
  beta: number;
  /** Freezing and boiling points at one atmosphere, °C. */
  freezesC: number;
  boilsC: number;
}

/**
 * The two classic thermometer liquids. Mercury: 1.81 × 10⁻⁴ /K. Ethanol:
 * 1.09 × 10⁻³ /K (some tables give 0.75 × 10⁻³; measured densities at 20 and
 * 30 °C support the larger value).
 */
export const THERMOMETER_LIQUIDS: Readonly<Record<ThermometerLiquidKey, ThermometerLiquid>> = {
  mercury: { key: "mercury", beta: 1.81e-4, freezesC: -38.83, boilsC: 356.73 },
  ethanol: { key: "ethanol", beta: 1.09e-3, freezesC: -114.14, boilsC: 78.23 },
};

/** Volume expansion coefficient of the glass of the bulb, 1/K. */
export const GLASS_BETA = volumeCoefficientFromLinear(LINEAR_EXPANSION.glass);

/**
 * How far the thread moves along the stem per kelvin, m/K.
 *
 * The liquid in the bulb swells by β_liquid · V per kelvin and the bulb itself
 * by β_glass · V, so the volume pushed into the bore is their difference (the
 * apparent expansion), and it fills a length of that volume over the bore's
 * cross-section. The little liquid already in the stem is neglected.
 */
export function thermometerSensitivity(
  bulbVolume: number,
  boreDiameter: number,
  betaLiquid: number,
  betaGlass: number = GLASS_BETA,
): number {
  if (bulbVolume <= 0 || boreDiameter <= 0) throw new RangeError("bulb and bore must be positive");
  const area = (Math.PI * boreDiameter * boreDiameter) / 4;
  return (bulbVolume * (betaLiquid - betaGlass)) / area;
}

/** The span of temperature a stem of length `stemLength` can show, K. */
export function thermometerRange(stemLength: number, sensitivity: number): number {
  return stemLength / sensitivity;
}

// ── 3. Landmarks on the scales ─────────────────────────────────────────────

export type LandmarkKey =
  | "absoluteZero"
  | "nitrogenBoils"
  | "dryIce"
  | "scalesMeet"
  | "iceMelts"
  | "body"
  | "waterBoils";

/** Temperatures worth marking on a scale, in kelvin, coldest first. */
export const TEMPERATURE_LANDMARKS: readonly { key: LandmarkKey; kelvin: number }[] = [
  { key: "absoluteZero", kelvin: 0 },
  { key: "nitrogenBoils", kelvin: 77.36 },
  { key: "dryIce", kelvin: 194.7 },
  { key: "scalesMeet", kelvin: -40 - ABSOLUTE_ZERO_C },
  { key: "iceMelts", kelvin: 273.15 },
  { key: "body", kelvin: 310.15 },
  { key: "waterBoils", kelvin: 373.13 },
];

/**
 * Zero of a constant-volume gas thermometer, in °C, from its pressures at the
 * ice point (0 °C) and the steam point (100 °C): the straight line through
 * the two readings reaches zero pressure at −100 · P₀ / (P₁₀₀ − P₀).
 */
export function gasThermometerZeroC(pIce: number, pSteam: number): number {
  if (pSteam <= pIce) throw new RangeError("steam-point pressure must exceed ice-point pressure");
  return (-100 * pIce) / (pSteam - pIce);
}

// ── 4. Two blocks in contact ───────────────────────────────────────────────

export interface ContactPair {
  /** Heat capacities of the two blocks, J/K. */
  capacityA: number;
  capacityB: number;
  /** Starting temperatures (°C or K, one scale throughout). */
  startA: number;
  startB: number;
  /** Conductance of the contact between them, W/K. */
  contact: number;
  /** Conductance from each block to the room, W/K. Zero when insulated. */
  leak: number;
  /** Temperature of the room, on the same scale. */
  room: number;
}

export interface ContactState {
  tA: number;
  tB: number;
  /** Heat flowing from A to B at this moment, W. Negative when it runs from B to A. */
  flowAB: number;
  /** Change of each block's internal energy since the start, J. */
  energyA: number;
  energyB: number;
}

/**
 * Temperatures of two blocks a time `t` after they are put in contact.
 *
 *   C_A dT_A/dt = −G (T_A − T_B) − g (T_A − T_room)
 *   C_B dT_B/dt = +G (T_A − T_B) − g (T_B − T_room)
 *
 * The same heat current G (T_A − T_B) leaves one block and enters the other,
 * so with g = 0 the sum C_A T_A + C_B T_B never changes. The system is linear
 * with two distinct real rates, so the matrix exponential is written out
 * exactly and the result does not depend on a time step.
 */
export function contactPairAt(pair: ContactPair, t: number): ContactState {
  const { capacityA: cA, capacityB: cB, contact: G, leak: g, room } = pair;
  if (cA <= 0 || cB <= 0) throw new RangeError("heat capacities must be positive");
  if (G <= 0 || g < 0) throw new RangeError("contact must be positive and leak non-negative");
  if (t < 0) throw new RangeError("time must be non-negative");
  const m11 = -(G + g) / cA;
  const m12 = G / cA;
  const m21 = G / cB;
  const m22 = -(G + g) / cB;
  const tr = m11 + m22;
  const det = m11 * m22 - m12 * m21;
  const root = Math.sqrt(tr * tr - 4 * det);
  const l1 = (tr + root) / 2; // the slow rate (zero when insulated)
  const l2 = (tr - root) / 2; // the fast rate
  const e1 = Math.exp(l1 * t);
  const e2 = Math.exp(l2 * t);
  // exp(Mt) = p·I + q·M
  const p = (l1 * e2 - l2 * e1) / (l1 - l2);
  const q = (e1 - e2) / (l1 - l2);
  const xA = pair.startA - room;
  const xB = pair.startB - room;
  const tA = room + p * xA + q * (m11 * xA + m12 * xB);
  const tB = room + p * xB + q * (m21 * xA + m22 * xB);
  return {
    tA,
    tB,
    flowAB: G * (tA - tB),
    energyA: cA * (tA - pair.startA),
    energyB: cB * (tB - pair.startB),
  };
}

/** The common temperature an insulated pair ends at: (C_A T_A + C_B T_B) / (C_A + C_B). */
export function contactFinalTemperature(pair: Pick<ContactPair, "capacityA" | "capacityB" | "startA" | "startB">): number {
  return (pair.capacityA * pair.startA + pair.capacityB * pair.startB) / (pair.capacityA + pair.capacityB);
}

/** Time in which the gap between two insulated blocks falls by a factor e, s. */
export function contactTimeConstant(capacityA: number, capacityB: number, contact: number): number {
  return 1 / (contact * (1 / capacityA + 1 / capacityB));
}
