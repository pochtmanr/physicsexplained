/**
 * FIG.25a and FIG.25c — latent heats and volume changes along the lines of the
 * phase diagram, and the pressure of a skate on ice.
 *
 * Boiling: enthalpy and specific volume of the two saturated phases from the
 * NIST Chemistry WebBook (IAPWS-95 for water, Span and Wagner 1996 for carbon
 * dioxide). Between the listed temperatures both are interpolated against
 * (1 − T/T_c)^0.38, in which they are nearly straight; the slope that follows
 * agrees with the vapour-pressure curve of `phase-diagram.ts` to 1 %.
 * Melting of ice: 334 kJ/kg and −1.63 cm³/mol at the triple point.
 *
 * SI units: J/kg, m³/kg, K, Pa. React-free.
 */
import { DV_FUS_WATER_MOLAR, P_ATM } from "./clausius-clapeyron";
import { L_FUSION } from "./phase-change";
import { ICE_IH_END_K, LINES, meltingPressure, meltingTemperature, type Substance } from "./phase-diagram";
import { WATER_KG_PER_MOL } from "./phase-free-energy";

/** [T in K, latent heat in kJ/kg, volume change in m³/kg]. */
type Row = readonly [number, number, number];

const BOILING: Readonly<Record<Substance, readonly Row[]>> = {
  water: [
    [274, 2499, 194.43], [286, 2470.4, 88.886], [298, 2442, 43.704], [310, 2413.5, 22.902],
    [322, 2384.8, 12.692], [334, 2355.6, 7.3891], [346, 2326, 4.4937], [358, 2295.7, 2.8404],
    [370, 2264.7, 1.858], [382, 2232.8, 1.2528], [394, 2199.8, 0.86803], [406, 2165.4, 0.61602],
    [418, 2129.6, 0.44662], [430, 2092.1, 0.33], [442, 2052.8, 0.24798], [454, 2011.2, 0.18914],
    [466, 1967.1, 0.14616], [478, 1920.5, 0.11426], [490, 1871, 0.090205], [502, 1818, 0.071819],
    [514, 1761.3, 0.057579], [526, 1700.2, 0.046413], [538, 1634.4, 0.037555], [550, 1562.8, 0.030449],
    [562, 1484.6, 0.024683], [574, 1398.2, 0.019949], [586, 1301.8, 0.016014], [598, 1192.2, 0.012694],
    [610, 1064.8, 0.0098348], [622, 909.7, 0.007295], [634, 702.2, 0.0048795], [646, 274.6, 0.0016258],
  ],
  co2: [
    [217, 349.74, 0.070602], [220, 344.91, 0.062363], [223, 339.98, 0.055252], [226, 334.94, 0.049086],
    [229, 329.78, 0.043719], [232, 324.48, 0.039028], [235, 319.05, 0.034914], [238, 313.47, 0.031292],
    [241, 307.72, 0.028092], [244, 301.79, 0.025256], [247, 295.66, 0.022734], [250, 289.33, 0.020483],
    [253, 282.77, 0.018468], [256, 275.97, 0.016659], [259, 268.9, 0.01503], [262, 261.53, 0.013558],
    [265, 253.82, 0.012222], [268, 245.76, 0.011008], [271, 237.26, 0.0098993], [274, 228.3, 0.0088835],
    [277, 218.79, 0.0079479], [280, 208.64, 0.0070822], [283, 197.72, 0.0062764], [286, 185.87, 0.0055206],
    [289, 172.81, 0.0048043], [292, 158.16, 0.004116], [295, 141.26, 0.0034394], [298, 120.81, 0.0027481],
    [301, 93.3, 0.0019765], [304, 29.58, 0.0005748],
  ],
};

/** Range of temperatures at which the boiling line can be read, K. */
export const BOILING_RANGE: Readonly<Record<Substance, readonly [number, number]>> = {
  water: [274, 630],
  co2: [217, 300],
};

export interface Transition {
  /** Latent heat, J/kg. */
  latent: number;
  /** Change of volume, second phase minus first, m³/kg. */
  deltaV: number;
}

/** Latent heat and volume change of boiling at `tempK`, clamped to the table. */
export function boilingTransition(substance: Substance, tempK: number): Transition {
  const rows = BOILING[substance];
  const tc = LINES[substance].criticalK;
  const T = Math.min(Math.max(tempK, rows[0][0]), rows[rows.length - 1][0]);
  let i = 0;
  while (i < rows.length - 2 && T > rows[i + 1][0]) i++;
  const x = (t: number) => Math.pow(1 - t / tc, 0.38);
  const [t0, l0, v0] = rows[i];
  const [t1, l1, v1] = rows[i + 1];
  const f = (x(T) - x(t0)) / (x(t1) - x(t0));
  // The volume falls by powers of ten when cold, so its logarithm is
  // interpolated against 1/T there and against x near the critical point.
  const g = T < 0.85 * tc ? (1 / T - 1 / t0) / (1 / t1 - 1 / t0) : f;
  return { latent: 1000 * (l0 + f * (l1 - l0)), deltaV: v0 * Math.pow(v1 / v0, g) };
}

/** Latent heat and volume change of melting ice at the triple point. The volume shrinks. */
export const ICE_MELTING: Transition = {
  latent: L_FUSION,
  deltaV: DV_FUS_WATER_MOLAR / WATER_KG_PER_MOL,
};

// ── A skate on ice (FIG.25c) ────────────────────────────────────────────────

/** Standard gravity, m/s². */
const G = 9.80665;

/** Pressure of a mass resting on an area, Pa. */
export function contactPressure(massKg: number, areaM2: number): number {
  return (massKg * G) / areaM2;
}

/**
 * Hardness of ice: the pressure at which it gives way under a load, Pa.
 * (14.7 − 0.6 T) MPa with T in °C, the fit of Poirier and others as quoted by
 * van Leeuwen, SciPost Phys. 3, 042 (2017), eq. 5. Other methods of
 * measurement give other values.
 */
export function iceHardness(tempC: number): number {
  return (14.7 - 0.6 * Math.min(tempC, 0)) * 1e6;
}

/** Extra pressure, above one atmosphere, that melts ice at `tempC`, Pa; null where no pressure melts ordinary ice. */
export function pressureToMelt(tempC: number): number | null {
  const T = tempC + 273.15;
  if (T < ICE_IH_END_K) return null;
  return Math.max(0, meltingPressure("water", T) - P_ATM);
}

/** Melting temperature of ice under an extra pressure (above one atmosphere), °C. */
export function meltingPointUnder(extraPa: number): number {
  return (meltingTemperature("water", P_ATM + extraPa) ?? NaN) - 273.15;
}

export interface SkateState {
  /** Weight over the area asked for, Pa. */
  nominal: number;
  /** Pressure at which ice gives way at this temperature, Pa. */
  hardness: number;
  /** Pressure on the ice: the smaller of the two, Pa. */
  pressure: number;
  /** Area that carries the weight, m²: larger than asked for once the ice gives way. */
  area: number;
  yields: boolean;
  /** Melting point under that pressure, °C. */
  meltsAt: number;
  /** Extra pressure that would melt this ice, Pa, or null. */
  needed: number | null;
}

/** What a skater of `massKg` does to ice at `iceC` through a total contact area `areaM2`. */
export function skateState(massKg: number, areaM2: number, iceC: number): SkateState {
  const nominal = contactPressure(massKg, areaM2);
  const hardness = iceHardness(iceC);
  const yields = nominal > hardness;
  const pressure = yields ? hardness : nominal;
  return {
    nominal,
    hardness,
    pressure,
    area: (massKg * G) / pressure,
    yields,
    meltsAt: meltingPointUnder(pressure),
    needed: pressureToMelt(iceC),
  };
}

/** The coldest ice that pressure alone can melt before the ice gives way, °C. */
export function coldestPressureMelt(): number {
  let lo = -10;
  let hi = -0.1;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if ((pressureToMelt(mid) ?? Infinity) > iceHardness(mid)) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
