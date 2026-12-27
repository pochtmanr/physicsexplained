/**
 * FIG.05 PHASE CHANGES AND LATENT HEAT — the coexistence lines of water and
 * carbon dioxide, from published correlations of measured data.
 *
 * Water:
 *   - liquid–vapour: Wagner and Pruss, "International equations for the
 *     saturation properties of ordinary water substance", J. Phys. Chem. Ref.
 *     Data 22, 783 (1993), eq. 1 (also IAPWS SR1-86, 1992).
 *   - ice Ih–vapour and ice Ih–liquid: IAPWS R14-08(2011), "Revised release on
 *     the pressure along the melting and sublimation curves of ordinary water
 *     substance" (Wagner, Riethmann, Feistel and Harvey, J. Phys. Chem. Ref.
 *     Data 40, 043103, 2011). The ice Ih melting line ends at 251.165 K and
 *     208.566 MPa, where ice III begins; nothing here goes above that.
 * Carbon dioxide: Span and Wagner, J. Phys. Chem. Ref. Data 25, 1509 (1996),
 *     eqs. 3.10 (melting), 3.12 (sublimation) and 3.13 (vapour pressure).
 *
 * The correlations carry their own triple and critical constants. For water
 * they are the charter's. For CO₂ Span and Wagner use 216.592 K, 0.51795 MPa
 * and 304.1282 K, 7.3773 MPa, within 0.1 % of the rounded values in
 * `phase-change.ts`.
 *
 * React-free. SI units: K and Pa.
 */

export type Substance = "water" | "co2";
export type PhaseName = "solid" | "liquid" | "vapor" | "supercritical";

export interface SubstanceLines {
  /** Triple point: temperature, K, and pressure, Pa. */
  tripleK: number;
  triplePa: number;
  /** Critical point. */
  criticalK: number;
  criticalPa: number;
  /** Lowest temperature at which the sublimation line is used, K. */
  minK: number;
  /** Highest pressure at which the melting line is used, Pa. */
  maxMeltPa: number;
}

export const LINES: Readonly<Record<Substance, SubstanceLines>> = {
  water: {
    tripleK: 273.16,
    triplePa: 611.657,
    criticalK: 647.096,
    criticalPa: 22.064e6,
    minK: 130,
    maxMeltPa: 200e6,
  },
  co2: {
    tripleK: 216.592,
    triplePa: 0.51795e6,
    criticalK: 304.1282,
    criticalPa: 7.3773e6,
    minK: 140,
    maxMeltPa: 200e6,
  },
};

/** Standard atmosphere, Pa. */
export const ATMOSPHERE_PA = 101_325;

function sumPowers(x: number, a: readonly number[], b: readonly number[]): number {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * Math.pow(x, b[i]);
  return s;
}

const WATER_VAP_A = [-7.85951783, 1.84408259, -11.7866497, 22.6807411, -15.9618719, 1.80122502];
const WATER_VAP_B = [1, 1.5, 3, 3.5, 4, 7.5];
const WATER_SUB_A = [-0.212144006e2, 0.273203819e2, -0.610598130e1];
const WATER_SUB_B = [0.333333333e-2, 0.120666667e1, 0.170333333e1];
const WATER_MELT_A = [0.119539337e7, 0.808183159e5, 0.333826860e4];
const WATER_MELT_B = [0.3e1, 0.2575e2, 0.10375e3];
/** Where the ice Ih melting line ends (ice Ih, ice III and liquid meet), K. */
export const ICE_IH_END_K = 251.165;

const CO2_VAP_A = [-7.0602087, 1.9391218, -1.6463597, -3.2995634];
const CO2_VAP_B = [1, 1.5, 2, 4];
const CO2_SUB_A = [-14.740846, 2.4327015, -5.3061778];
const CO2_SUB_B = [1, 1.9, 2.9];
const CO2_MELT_A1 = 1955.539;
const CO2_MELT_A2 = 2055.4593;

/**
 * Pressure at which liquid and vapour coexist at temperature `tempK`, Pa.
 * Defined from the triple point to the critical point; clamped outside.
 */
export function vapourPressure(substance: Substance, tempK: number): number {
  const s = LINES[substance];
  const T = Math.min(Math.max(tempK, s.tripleK), s.criticalK);
  const tau = 1 - T / s.criticalK;
  const [a, b] = substance === "water" ? [WATER_VAP_A, WATER_VAP_B] : [CO2_VAP_A, CO2_VAP_B];
  return s.criticalPa * Math.exp((s.criticalK / T) * sumPowers(tau, a, b));
}

/** Pressure at which solid and vapour coexist at `tempK` (at or below the triple point), Pa. */
export function sublimationPressure(substance: Substance, tempK: number): number {
  const s = LINES[substance];
  const T = Math.min(tempK, s.tripleK);
  const theta = T / s.tripleK;
  if (substance === "water") {
    return s.triplePa * Math.exp(sumPowers(theta, WATER_SUB_A, WATER_SUB_B) / theta);
  }
  return s.triplePa * Math.exp(sumPowers(1 - theta, CO2_SUB_A, CO2_SUB_B) / theta);
}

/**
 * Pressure at which solid and liquid coexist at `tempK`, Pa. For water this is
 * the ice Ih line, which exists only from 251.165 K to 273.16 K and FALLS with
 * temperature. For CO₂ it rises from the triple point.
 */
export function meltingPressure(substance: Substance, tempK: number): number {
  const s = LINES[substance];
  if (substance === "water") {
    const T = Math.min(Math.max(tempK, ICE_IH_END_K), s.tripleK);
    const theta = T / s.tripleK;
    let sum = 0;
    for (let i = 0; i < 3; i++) sum += WATER_MELT_A[i] * (1 - Math.pow(theta, WATER_MELT_B[i]));
    return s.triplePa * (1 + sum);
  }
  const x = Math.max(tempK, s.tripleK) / s.tripleK - 1;
  return s.triplePa * (1 + CO2_MELT_A1 * x + CO2_MELT_A2 * x * x);
}

/** Bisection for a monotonic function on [lo, hi]. */
function solve(f: (x: number) => number, target: number, lo: number, hi: number): number {
  const rising = f(hi) > f(lo);
  let a = lo;
  let b = hi;
  for (let i = 0; i < 60; i++) {
    const mid = (a + b) / 2;
    if (f(mid) < target === rising) a = mid;
    else b = mid;
  }
  return (a + b) / 2;
}

/**
 * Melting temperature at pressure `pressurePa`, K, or null where the substance
 * has no solid–liquid line in this model: below the triple pressure, or above
 * `maxMeltPa`.
 */
export function meltingTemperature(substance: Substance, pressurePa: number): number | null {
  const s = LINES[substance];
  if (pressurePa < s.triplePa || pressurePa > s.maxMeltPa) return null;
  if (substance === "water") {
    return solve((T) => meltingPressure("water", T), pressurePa, ICE_IH_END_K, s.tripleK);
  }
  const c = 1 - pressurePa / s.triplePa;
  const x = (-CO2_MELT_A1 + Math.sqrt(CO2_MELT_A1 * CO2_MELT_A1 - 4 * CO2_MELT_A2 * c)) / (2 * CO2_MELT_A2);
  return s.tripleK * (1 + x);
}

/**
 * Boiling temperature at pressure `pressurePa`, K, or null outside the range
 * from the triple pressure to the critical pressure.
 */
export function boilingTemperature(substance: Substance, pressurePa: number): number | null {
  const s = LINES[substance];
  if (pressurePa < s.triplePa || pressurePa > s.criticalPa) return null;
  return solve((T) => vapourPressure(substance, T), pressurePa, s.tripleK, s.criticalK);
}

/**
 * Sublimation temperature at pressure `pressurePa`, K, or null at or above the
 * triple pressure (where the solid melts instead).
 */
export function sublimationTemperature(substance: Substance, pressurePa: number): number | null {
  const s = LINES[substance];
  if (pressurePa >= s.triplePa || pressurePa <= 0) return null;
  return solve((T) => sublimationPressure(substance, T), pressurePa, 50, s.tripleK);
}

/** Slope dP/dT of the melting line at `tempK`, Pa/K, by a centred difference. */
export function meltingSlope(substance: Substance, tempK: number): number {
  const h = 1e-3;
  const s = LINES[substance];
  // One-sided at the triple point, where both lines end.
  const t0 = substance === "water" ? Math.min(tempK, s.tripleK) - 2 * h : Math.max(tempK, s.tripleK);
  const t1 = t0 + 2 * h;
  return (meltingPressure(substance, t1) - meltingPressure(substance, t0)) / (t1 - t0);
}

/** The phase that is stable at (`tempK`, `pressurePa`). */
export function phaseAt(substance: Substance, tempK: number, pressurePa: number): PhaseName {
  const s = LINES[substance];
  if (tempK >= s.criticalK) return pressurePa >= s.criticalPa ? "supercritical" : "vapor";
  if (pressurePa < s.triplePa) {
    return tempK < s.tripleK && pressurePa >= sublimationPressure(substance, tempK) ? "solid" : "vapor";
  }
  // At or above the triple pressure there is a melting temperature.
  const tMelt = meltingTemperature(substance, Math.min(pressurePa, s.maxMeltPa)) ?? s.tripleK;
  if (tempK < tMelt) return "solid";
  return pressurePa < vapourPressure(substance, tempK) ? "vapor" : "liquid";
}
