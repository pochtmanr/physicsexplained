/**
 * Dictionary figures of wave 7, term set 1: vapour pressure, the straight line
 * that gives a latent heat, a sealed vessel on the coexistence curve, and the
 * premelted film on ice.
 *
 * Water comes from `phase-diagram.ts` and `water-saturation.ts`. Other liquids
 * use the Antoine fits log₁₀(P/bar) = A − B/(T + C) of the NIST Chemistry
 * WebBook. SI units unless a name says otherwise. React-free.
 */
import { L_VAP_WATER_MOLAR, R_GAS, T_BOIL_WATER } from "./clausius-clapeyron";
import { L_FUSION } from "./phase-change";
import { LINES, vapourPressure } from "./phase-diagram";
import { WATER_KG_PER_MOL } from "./phase-free-energy";
import { createRng } from "./random";
import { saturatedLiquidDensity, saturatedVapourDensity } from "./water-saturation";

export const ZERO_C = 273.15;

// ── Vapour pressure of several liquids ──────────────────────────────────────

export type Liquid = "ether" | "acetone" | "ethanol" | "water" | "mercury";

interface LiquidData {
  /** [A, B, C] for bar and K; null for water, which has its own equation. */
  antoine: readonly [number, number, number] | null;
  /** Latent heat measured at the normal boiling point, J/mol, and that temperature, K. */
  latent: number;
  boilsK: number;
}

/**
 * Fits: ether, Taylor and Smith (1922); acetone, Ambrose and others (1974);
 * ethanol, Kretschmer and Wiebe (1949); mercury, Hicks (1963). NIST's other set
 * for ether misses its boiling point by 2 K and is not used. Latent heats:
 * Majer and Svoboda (1985) by way of NIST; mercury 59.11 kJ/mol, with the
 * boiling point of Huber, Laesecke and Friend (2006).
 */
export const LIQUIDS: Readonly<Record<Liquid, LiquidData>> = {
  ether: { antoine: [4.13377, 1102.878, -40.46], latent: 26_520, boilsK: 307.6 },
  acetone: { antoine: [4.42448, 1312.253, -32.445], latent: 29_100, boilsK: 329.3 },
  ethanol: { antoine: [5.37229, 1670.409, -40.191], latent: 38_560, boilsK: 351.5 },
  water: { antoine: null, latent: L_VAP_WATER_MOLAR, boilsK: T_BOIL_WATER },
  mercury: { antoine: [4.85767, 3007.129, -10.001], latent: 59_110, boilsK: 629.77 },
};

/** Vapour pressure of a liquid at `tempK`, Pa. */
export function vapourPressureOf(liquid: Liquid, tempK: number): number {
  const fit = LIQUIDS[liquid].antoine;
  if (!fit) return vapourPressure("water", tempK);
  const [a, b, c] = fit;
  return 1e5 * 10 ** (a - b / (tempK + c));
}

/** Temperature at which the vapour pressure reaches `pressurePa`, K. */
export function boilingPointOf(liquid: Liquid, pressurePa: number): number {
  let lo = liquid === "water" ? LINES.water.tripleK : 200;
  let hi = liquid === "water" ? LINES.water.criticalK : 900;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (vapourPressureOf(liquid, mid) < pressurePa) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/**
 * Latent heat from two points of the vapour-pressure curve, J/mol:
 * L = R ln(P₂/P₁)/(1/T₁ − 1/T₂). Ideal vapour, no volume for the liquid.
 * Null when the two temperatures are the same.
 */
export function latentFromTwoPoints(liquid: Liquid, t1K: number, t2K: number): number | null {
  if (t1K === t2K) return null;
  return (R_GAS * Math.log(vapourPressureOf(liquid, t2K) / vapourPressureOf(liquid, t1K))) / (1 / t1K - 1 / t2K);
}

// ── Evaporation against condensation in a closed vessel ─────────────────────

/**
 * Mass of water vapour that strikes a surface each second, kg/(m²·s), at
 * pressure `pressurePa`: P·√(M/2πRT). At the vapour pressure this is also the
 * rate of evaporation, if every molecule that strikes the liquid is caught.
 */
export function strikingRate(pressurePa: number, tempK: number): number {
  return pressurePa * Math.sqrt(WATER_KG_PER_MOL / (2 * Math.PI * R_GAS * tempK));
}

/**
 * Time constant with which water vapour fills an evacuated space of `heightM`
 * above the liquid, s: h·√(2πM/RT).
 */
export function fillingTime(heightM: number, tempK: number): number {
  return heightM * Math.sqrt((2 * Math.PI * WATER_KG_PER_MOL) / (R_GAS * tempK));
}

export interface FillingState {
  pressure: number;
  vapourPressure: number;
  evaporation: number;
  condensation: number;
}

/** The space above water, `timeS` after it was empty. */
export function fillingState(tempK: number, heightM: number, timeS: number): FillingState {
  const full = vapourPressure("water", tempK);
  const pressure = full * (1 - Math.exp(-Math.max(0, timeS) / fillingTime(heightM, tempK)));
  return {
    pressure,
    vapourPressure: full,
    evaporation: strikingRate(full, tempK),
    condensation: strikingRate(pressure, tempK),
  };
}

/** Places and velocities for the dots of the vapour, as fractions of the space (per second). */
export function vapourDots(count: number): { x: number; y: number; vx: number; vy: number }[] {
  const rng = createRng(71);
  return Array.from({ length: count }, () => {
    const angle = 2 * Math.PI * rng();
    const speed = 0.12 + 0.2 * rng();
    return { x: rng(), y: rng(), vx: speed * Math.cos(angle), vy: speed * Math.sin(angle) };
  });
}

/** A point that moves steadily between two walls at 0 and 1. */
export function bounce(start: number, velocity: number, time: number): number {
  const s = (((start + velocity * time) % 2) + 2) % 2;
  return s > 1 ? 2 - s : s;
}

// ── Water sealed in a vessel of fixed volume ────────────────────────────────

/** Mean densities offered, kg/m³: total mass divided by the vessel's volume. */
export const FILLINGS = { little: 5, critical: 322, full: 700 } as const;
export type Filling = keyof typeof FILLINGS;

export interface VesselState {
  /** Share of the volume that is liquid, 0 to 1. */
  liquidVolume: number;
  /** Share of the mass that is liquid, 0 to 1. */
  liquidMass: number;
  phases: "both" | "vapour" | "liquid" | "fluid";
  /** Pa. Null once the vessel is full of liquid or holds one fluid: not computed here. */
  pressure: number | null;
}

/** Share of the volume that must be liquid at `tempK`; outside 0 to 1 one phase is gone. */
function liquidShare(meanDensity: number, tempK: number): number {
  const l = saturatedLiquidDensity(tempK);
  const v = saturatedVapourDensity(tempK);
  return (meanDensity - v) / (l - v);
}

/** Temperature at which one of the two phases disappears, K. */
export function leavesCurveAt(meanDensity: number): number {
  let lo: number = LINES.water.tripleK;
  let hi: number = LINES.water.criticalK - 1e-6;
  const both = (T: number) => {
    const x = liquidShare(meanDensity, T);
    return x > 0 && x < 1;
  };
  if (both(hi)) return LINES.water.criticalK;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (both(mid)) lo = mid;
    else hi = mid;
  }
  return lo;
}

/**
 * Water sealed in a vessel at a mean density. While both phases are present
 * the pressure is the vapour pressure. Once the liquid is gone, the vapour is
 * followed as an ideal gas from the point where it left the curve.
 */
export function vesselState(meanDensity: number, tempK: number): VesselState {
  const leaves = leavesCurveAt(meanDensity);
  if (tempK < leaves) {
    const share = Math.min(1, Math.max(0, liquidShare(meanDensity, tempK)));
    return {
      liquidVolume: share,
      liquidMass: (share * saturatedLiquidDensity(tempK)) / meanDensity,
      phases: "both",
      pressure: vapourPressure("water", tempK),
    };
  }
  if (meanDensity < FILLINGS.critical) {
    return { liquidVolume: 0, liquidMass: 0, phases: "vapour", pressure: (vapourPressure("water", leaves) * tempK) / leaves };
  }
  if (tempK >= LINES.water.criticalK) return { liquidVolume: 1, liquidMass: 1, phases: "fluid", pressure: null };
  return { liquidVolume: 1, liquidMass: 1, phases: "liquid", pressure: null };
}

// ── The premelted film on ice ───────────────────────────────────────────────

/** Height of one double layer of molecules in ice, seen on the basal face, m. */
export const BILAYER_M = 0.37e-9;

/** Temperature at which the second double layer melts, K (Sánchez and others, 2017). */
export const SECOND_LAYER_K = 257;

/** Double layers without crystal order on the basal face; the experiment covers 235 to 273 K. */
export function moltenBilayers(tempK: number): 1 | 2 {
  return tempK < SECOND_LAYER_K ? 1 : 2;
}

export type FilmMethod = "protons" | "xray" | "light" | "tip" | "absorption" | "vibration" | "simulation";

export interface FilmEstimate {
  method: FilmMethod;
  /** Degrees below 273.15 K. */
  below: number;
  /** Thickness, nm. */
  nm: number;
}

/**
 * Estimates of the film's thickness as collected by Slater and Michaelides,
 * "Surface premelting of water ice", Nat. Rev. Chem. 3, 172 (2019). The
 * vibration entry is two double layers at the step of 257 K.
 */
export const FILM_ESTIMATES: readonly FilmEstimate[] = [
  { method: "protons", below: 2.15, nm: 80 },
  { method: "xray", below: 0.3, nm: 50 },
  { method: "xray", below: 1.15, nm: 15 },
  { method: "light", below: 0.1, nm: 18 },
  { method: "light", below: 1.15, nm: 20 },
  { method: "light", below: 1.15, nm: 30 },
  { method: "tip", below: 1.15, nm: 32 },
  { method: "tip", below: 10.15, nm: 11 },
  { method: "absorption", below: 2.15, nm: 2 },
  { method: "vibration", below: 16.15, nm: (2 * BILAYER_M) / 1e-9 },
  { method: "simulation", below: 0.25, nm: 1.8 },
];

/**
 * Thickness of a film held by van der Waals forces, d = d₁·ΔT^(−1/3), where
 * `atOneDegree` is the thickness one degree below melting. Same unit as d₁.
 */
export function filmThickness(atOneDegree: number, degreesBelow: number): number {
  return atOneDegree * Math.cbrt(1 / degreesBelow);
}

/** Density of ice at 0 °C, kg/m³. */
const ICE_DENSITY = 917;

/** Largest pressure freezing water can exert through a premelted film, Pa: ρ·L·ΔT/T_m. */
export function frostPressure(degreesBelow: number): number {
  return (ICE_DENSITY * L_FUSION * degreesBelow) / ZERO_C;
}
