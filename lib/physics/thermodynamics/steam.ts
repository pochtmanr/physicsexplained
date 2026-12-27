/**
 * Enthalpy and entropy of water and steam, for the steam cycle of FIG.10.
 *
 * Saturation line: W. Wagner and A. Pruss, "International Equations for the
 * Saturation Properties of Ordinary Water Substance", J. Phys. Chem. Ref. Data
 * 22, 783 (1993), eqs. 4 to 9 (IAPWS SR1-86, revised 1992). Pressure and
 * densities come from `phase-diagram.ts` and `water-saturation.ts`.
 *
 * Superheated steam: IAPWS Industrial Formulation 1997, region 2 (eqs. 15–17),
 * valid from 273.15 K to 1073.15 K up to the saturation line, and above
 * 623.15 K up to 16.5 MPa at least. The two sources differ by less than
 * 1 kJ/kg where they meet between 20 and 340 °C.
 *
 * Zero of energy and entropy: liquid water at the triple point.
 * SI units: K, Pa, J/kg, J/(kg·K). No React.
 */
import { LINES, boilingTemperature, vapourPressure } from "./phase-diagram";
import { saturatedLiquidDensity, saturatedVapourDensity, vapourPressureSlope } from "./water-saturation";

const TC = LINES.water.criticalK;
const D = [-5.65134998e-8, 2690.66631, 127.287297, -135.003439, 0.981825814];
const D_ALPHA = -1135.905627715;
const D_PHI = 2319.5246;
const ALPHA_0 = 1000;

function auxiliary(tempK: number): { alpha: number; phi: number } {
  const q = tempK / TC;
  const alpha = D_ALPHA + D[0] * q ** -19 + D[1] * q + D[2] * q ** 4.5 + D[3] * q ** 5 + D[4] * q ** 54.5;
  const phi =
    D_PHI +
    (19 / 20) * D[0] * q ** -20 +
    D[1] * Math.log(q) +
    (9 / 7) * D[2] * q ** 3.5 +
    (5 / 4) * D[3] * q ** 4 +
    (109 / 107) * D[4] * q ** 53.5;
  return { alpha: ALPHA_0 * alpha, phi: (ALPHA_0 / TC) * phi };
}

export interface Saturation {
  /** Temperature, K, and saturation pressure, Pa. */
  T: number;
  P: number;
  /** Specific enthalpy of the liquid and of the vapour, J/kg. */
  hLiquid: number;
  hVapour: number;
  /** Specific entropy of the liquid and of the vapour, J/(kg·K). */
  sLiquid: number;
  sVapour: number;
  /** Specific volume of the liquid, m³/kg. */
  vLiquid: number;
}

/** Water and steam in balance at `tempK` (triple point to critical point). */
export function saturation(tempK: number): Saturation {
  const T = Math.min(Math.max(tempK, LINES.water.tripleK), TC);
  const { alpha, phi } = auxiliary(T);
  const slope = vapourPressureSlope(T);
  const vLiquid = 1 / saturatedLiquidDensity(T);
  const vVapour = 1 / saturatedVapourDensity(T);
  return {
    T,
    P: vapourPressure("water", T),
    hLiquid: alpha + T * vLiquid * slope,
    hVapour: alpha + T * vVapour * slope,
    sLiquid: phi + vLiquid * slope,
    sVapour: phi + vVapour * slope,
    vLiquid,
  };
}

/** Specific gas constant of water in IF97, J/(kg·K). */
const R_WATER = 461.526;
const J0 = [0, 1, -5, -4, -3, -2, -1, 2, 3];
const N0 = [
  -9.6927686500217, 10.086655968018, -0.005608791128302, 0.071452738081455, -0.40710498223928, 1.4240819171444,
  -4.383951131945, -0.28408632460772, 0.021268463753307,
];
/** [I, J, n] of the residual part of region 2. */
const RESIDUAL: readonly (readonly [number, number, number])[] = [
  [1, 0, -0.0017731742473213],
  [1, 1, -0.017834862292358],
  [1, 2, -0.045996013696365],
  [1, 3, -0.057581259083432],
  [1, 6, -0.05032527872793],
  [2, 1, -3.3032641670203e-05],
  [2, 2, -0.00018948987516315],
  [2, 4, -0.0039392777243355],
  [2, 7, -0.043797295650573],
  [2, 36, -2.6674547914087e-05],
  [3, 0, 2.0481737692309e-08],
  [3, 1, 4.3870667284435e-07],
  [3, 3, -3.227767723857e-05],
  [3, 6, -0.0015033924542148],
  [3, 35, -0.040668253562649],
  [4, 1, -7.8847309559367e-10],
  [4, 2, 1.2790717852285e-08],
  [4, 3, 4.8225372718507e-07],
  [5, 7, 2.2922076337661e-06],
  [6, 3, -1.6714766451061e-11],
  [6, 16, -0.0021171472321355],
  [6, 35, -23.895741934104],
  [7, 0, -5.905956432427e-18],
  [7, 11, -1.2621808899101e-06],
  [7, 25, -0.038946842435739],
  [8, 8, 1.1256211360459e-11],
  [8, 36, -8.2311340897998],
  [9, 13, 1.9809712802088e-08],
  [10, 4, 1.0406965210174e-19],
  [10, 10, -1.0234747095929e-13],
  [10, 14, -1.0018179379511e-09],
  [16, 29, -8.0882908646985e-11],
  [16, 50, 0.10693031879409],
  [18, 57, -0.33662250574171],
  [20, 20, 8.9185845355421e-25],
  [20, 35, 3.0629316876232e-13],
  [20, 48, -4.2002467698208e-06],
  [21, 21, -5.9056029685639e-26],
  [22, 53, 3.7826947613457e-06],
  [23, 39, -1.2768608934681e-15],
  [24, 26, 7.3087610595061e-29],
  [24, 40, 5.5414715350778e-17],
  [24, 58, -9.436970724121e-07],
];

/** Enthalpy and entropy of superheated steam at temperature T and pressure P. */
export function superheatedSteam(T: number, P: number): { h: number; s: number } {
  const tau = 540 / T;
  const pi = P / 1e6;
  let g = Math.log(pi);
  let gTau = 0;
  J0.forEach((j, i) => {
    g += N0[i] * tau ** j;
    gTau += N0[i] * j * tau ** (j - 1);
  });
  for (const [i, j, n] of RESIDUAL) {
    g += n * pi ** i * (tau - 0.5) ** j;
    if (j > 0) gTau += n * pi ** i * j * (tau - 0.5) ** (j - 1);
  }
  return { h: R_WATER * T * tau * gTau, s: R_WATER * (tau * gTau - g) };
}

export interface RankineSetup {
  /** Pressure in the boiler, Pa. */
  boilerP: number;
  /** Temperature of the steam leaving the superheater, K; null for saturated steam. */
  steamT: number | null;
  /** Temperature in the condenser, K. */
  condenserT: number;
}

export interface SteamState {
  T: number;
  P: number;
  h: number;
  s: number;
}

export interface RankineCycle {
  /** 1 leaving the condenser, 2 after the pump, 3 entering the turbine, 4 leaving it. */
  states: readonly [SteamState, SteamState, SteamState, SteamState];
  /** Boiling temperature in the boiler, K. */
  boilT: number;
  /** Share of vapour by mass after the turbine; 1 if the steam is still superheated. */
  dryness: number;
  /** All per kilogram of steam, J/kg. */
  heatIn: number;
  heatOut: number;
  turbineWork: number;
  pumpWork: number;
  net: number;
  efficiency: number;
  /** Heat in over the entropy it brings, K: the mean temperature at which heat enters. */
  meanT: number;
}

/** Temperature of steam of entropy `s` at pressure `P`, by bisection. */
function steamTemperatureAt(s: number, P: number, from: number): number {
  let lo = from;
  let hi = 1073.15;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (superheatedSteam(mid, P).s < s) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/**
 * The ideal steam cycle: a pump and a turbine without losses, heating and
 * condensing at constant pressure. The pump work is v·(P₂ − P₁), the liquid
 * taken as incompressible.
 */
export function rankineCycle({ boilerP, steamT, condenserT }: RankineSetup): RankineCycle {
  const low = saturation(condenserT);
  const boilT = boilingTemperature("water", boilerP) ?? TC;
  const high = saturation(boilT);
  const pumpWork = low.vLiquid * (boilerP - low.P);
  const s1 = { T: low.T, P: low.P, h: low.hLiquid, s: low.sLiquid };
  const s2 = { T: low.T, P: boilerP, h: low.hLiquid + pumpWork, s: low.sLiquid };
  const hot = steamT !== null && steamT > boilT;
  const s3 = hot
    ? { T: steamT, P: boilerP, ...superheatedSteam(steamT, boilerP) }
    : { T: boilT, P: boilerP, h: high.hVapour, s: high.sVapour };
  const x = (s3.s - low.sLiquid) / (low.sVapour - low.sLiquid);
  let s4: SteamState;
  if (x <= 1) s4 = { T: low.T, P: low.P, h: low.hLiquid + x * (low.hVapour - low.hLiquid), s: s3.s };
  else {
    const T = steamTemperatureAt(s3.s, low.P, low.T);
    s4 = { T, P: low.P, h: superheatedSteam(T, low.P).h, s: s3.s };
  }
  const heatIn = s3.h - s2.h;
  const heatOut = s4.h - s1.h;
  const turbineWork = s3.h - s4.h;
  return {
    states: [s1, s2, s3, s4],
    boilT,
    dryness: Math.min(1, x),
    heatIn,
    heatOut,
    turbineWork,
    pumpWork,
    net: turbineWork - pumpWork,
    efficiency: (turbineWork - pumpWork) / heatIn,
    meanT: heatIn / (s3.s - s2.s),
  };
}
