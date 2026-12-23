/**
 * Atmospheric pressure: the U.S. Standard Atmosphere (1976) up to 86 km, the
 * one-temperature barometric formula, Torricelli's barometer, and the force on
 * a pair of evacuated hemispheres. SI units throughout: Pa, m, K, N.
 *
 * Constants and layers: NOAA/NASA/USAF, U.S. Standard Atmosphere 1976,
 * tables 2 and 4.
 */

import { G_STANDARD, P_ATM, RHO_MERCURY } from "./fluids";

/** Gas constant as adopted by the 1976 standard, J/(mol·K). Not the 2019 SI value. */
export const R_1976 = 8.31432;
/** Mean molar mass of dry air near the ground, kg/mol. */
export const M_AIR = 0.0289644;
/** Sea-level temperature of the standard atmosphere, K. */
export const T_SEA_LEVEL = 288.15;
/** Earth radius the standard uses to turn height into geopotential height, m. */
export const R_EARTH_1976 = 6_356_766;
/** Heights the layered model below is defined for, m. */
export const STANDARD_MIN = -5_000;
export const STANDARD_MAX = 86_000;

/** Layer base (geopotential height, m) and temperature gradient above it (K/m). */
const LAYERS = [
  [0, -0.0065],
  [11_000, 0],
  [20_000, 0.001],
  [32_000, 0.0028],
  [47_000, 0],
  [51_000, -0.0028],
  [71_000, -0.002],
] as const;

/** g·M/R: how fast a cold gas thins out, K/m. */
const GMR = (G_STANDARD * M_AIR) / R_1976;

/** Pressure after climbing `dh` from a level at (p, T) with gradient `lapse`. */
function climb(p: number, T: number, lapse: number, dh: number): number {
  return lapse === 0
    ? p * Math.exp((-GMR * dh) / T)
    : p * Math.pow(T / (T + lapse * dh), GMR / lapse);
}

export interface AirState {
  /** Pa */
  pressure: number;
  /** K (the molecular-scale temperature; equal to T below 80 km) */
  temperature: number;
}

/** Pressure and temperature of the standard atmosphere at a height above sea level, m. */
export function standardAtmosphere(altitude: number): AirState {
  if (!(altitude >= STANDARD_MIN && altitude <= STANDARD_MAX)) {
    throw new RangeError("the layered standard atmosphere covers -5 to 86 km");
  }
  const h = (R_EARTH_1976 * altitude) / (R_EARTH_1976 + altitude);
  let p = P_ATM;
  let T = T_SEA_LEVEL;
  for (let i = 0; i < LAYERS.length; i++) {
    const [base, lapse] = LAYERS[i];
    const top = LAYERS[i + 1]?.[0] ?? Infinity;
    const dh = Math.min(h, top) - base;
    p = climb(p, T, lapse, dh);
    T += lapse * dh;
    if (h <= top) break;
  }
  return { pressure: p, temperature: T };
}

/** Scale height RT/(Mg): the climb that divides the pressure by e, m. */
export function scaleHeight(temperature: number = T_SEA_LEVEL): number {
  return temperature / GMR;
}

/** Barometric formula for air at one temperature all the way up: p₀·e^(−h/H). */
export function isothermalPressure(altitude: number, temperature: number = T_SEA_LEVEL): number {
  return P_ATM * Math.exp(-altitude / scaleHeight(temperature));
}

// ---- Boiling point of water -------------------------------------------------

/** Critical point of water. */
const T_CRITICAL = 647.096;
const P_CRITICAL = 22.064e6;
/** Wagner and Pruss (1992): coefficient and power of τ = 1 − T/Tc. */
const WAGNER_PRUSS = [
  [-7.85951783, 1],
  [1.84408259, 1.5],
  [-11.7866497, 3],
  [22.6807411, 3.5],
  [-15.9618719, 4],
  [1.80122502, 7.5],
] as const;

/** Vapour pressure of liquid water, Pa, for 273.16 K ≤ T ≤ 647.096 K. */
export function waterVapourPressure(temperature: number): number {
  const tau = 1 - temperature / T_CRITICAL;
  const sum = WAGNER_PRUSS.reduce((s, [a, n]) => s + a * Math.pow(tau, n), 0);
  return P_CRITICAL * Math.exp((T_CRITICAL / temperature) * sum);
}

/** Temperature at which water boils under a pressure, K. From 700 Pa to 200 kPa. */
export function boilingPoint(pressure: number): number {
  if (!(pressure >= 700 && pressure <= 200_000)) {
    throw new RangeError("pressure outside 700 Pa to 200 kPa");
  }
  let lo = 273.16;
  let hi = 400;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (waterVapourPressure(mid) < pressure) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

// ---- Barometer --------------------------------------------------------------

export interface BarometerState {
  /** Height of the mercury above the dish, measured straight up, m. */
  height: number;
  /** Length of mercury along the tube above the dish, m. */
  length: number;
  /** Length of tube left empty above the mercury, m. */
  gap: number;
  /** Pressure at the closed end, Pa: 0 while there is an empty space. */
  topPressure: number;
}

/**
 * A closed tube of mercury standing in an open dish. `tube` is its length above
 * the mercury in the dish and `tilt` its angle from the vertical, in radians.
 * Mercury vapour (about 0.2 Pa at 20 °C) and capillarity are neglected.
 */
export function barometer(pressure: number, tilt: number, tube: number): BarometerState {
  const free = pressure / (RHO_MERCURY * G_STANDARD);
  const reach = tube * Math.cos(tilt);
  const height = Math.min(free, reach);
  const length = height / Math.cos(tilt);
  return {
    height,
    length,
    gap: Math.max(0, tube - length),
    topPressure: Math.max(0, pressure - RHO_MERCURY * G_STANDARD * reach),
  };
}

// ---- Magdeburg hemispheres --------------------------------------------------

/** Pull needed to separate two hemispheres: Δp times the area of the rim's circle, N. */
export function hemisphereForce(diameter: number, outside: number, inside = 0): number {
  return (outside - inside) * Math.PI * (diameter / 2) ** 2;
}
