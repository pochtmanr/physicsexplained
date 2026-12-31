/**
 * Entropy and temperature of the universe as a whole (FIG.32a, c, d and problems).
 *
 * Black-hole temperature, radiation and lifetime come from
 * `lib/physics/relativity/hawking-radiation.ts`; nothing of that is repeated here.
 */
import { BOLTZMANN_CONSTANT, G_SI, H_BAR, SPEED_OF_LIGHT, YEAR_S } from "@/lib/physics/constants";
import { bekensteinHawkingEntropySI } from "@/lib/physics/relativity/black-hole-thermodynamics";
import {
  M_SUN,
  SIGMA_SB,
  T_CMB,
  evaporationLifetime,
  hawkingTemperature,
  horizonArea,
  massFromLifetime,
} from "@/lib/physics/relativity/hawking-radiation";

// ─── The budget of today ─────────────────────────────────────────────────────

export type EntropyKind = "holes" | "radiation" | "matter" | "horizon";
export type BudgetScheme = "observable" | "horizon";
export interface EntropyEntry {
  key: string;
  kind: EntropyKind;
  /** Entropy in units of k_B, with the published error up and down. */
  value: number;
  up: number;
  down: number;
}

/**
 * C. A. Egan and C. H. Lineweaver, "A larger estimate of the entropy of the
 * universe", ApJ 710 (2010) 1825, arXiv:0909.3983, Tables 1 and 2. The first is the
 * comoving volume we can see, the second the volume inside the cosmic event
 * horizon together with the horizon. For stellar holes, dark matter and gravitons
 * the paper gives the error in the power of ten (10^(97 +0.6 −1.2), for example).
 * Stars, observable: the paper prints 9.5e80, but its density 0.26 k/m³ times its volume
 * 3.65e80 m³ is 9.5e79, which also agrees with its Table 2 (3.5e78 in 1.37e79 m³).
 */
export const ENTROPY_BUDGET: Readonly<Record<BudgetScheme, readonly EntropyEntry[]>> = {
  observable: [
    { key: "supermassive", kind: "holes", value: 3.1e104, up: 3.0e104, down: 1.7e104 },
    { key: "stellar", kind: "holes", value: 5.9e97, up: 1.76e98, down: 5.53e97 },
    { key: "photons", kind: "radiation", value: 5.4e89, up: 0.15e89, down: 0.15e89 },
    { key: "neutrinos", kind: "radiation", value: 5.16e89, up: 0.15e89, down: 0.15e89 },
    { key: "darkMatter", kind: "matter", value: 2e88, up: 1.8e89, down: 1.8e88 },
    { key: "gravitons", kind: "radiation", value: 6.2e87, up: 3.6e87, down: 6.18e87 },
    { key: "gas", kind: "matter", value: 7.1e81, up: 5.6e81, down: 5.6e81 },
    { key: "stars", kind: "matter", value: 9.5e79, up: 4.5e79, down: 4.5e79 },
  ],
  horizon: [
    { key: "horizon", kind: "horizon", value: 2.6e122, up: 0.3e122, down: 0.3e122 },
    { key: "supermassive", kind: "holes", value: 1.2e103, up: 1.1e103, down: 0.7e103 },
    { key: "stellar", kind: "holes", value: 2.2e96, up: 6.6e96, down: 2.06e96 },
    { key: "photons", kind: "radiation", value: 2.03e88, up: 0.15e88, down: 0.15e88 },
    { key: "neutrinos", kind: "radiation", value: 1.93e88, up: 0.15e88, down: 0.15e88 },
    { key: "darkMatter", kind: "matter", value: 6e86, up: 5.4e87, down: 5.4e86 },
    { key: "gravitons", kind: "radiation", value: 2.3e86, up: 1.35e86, down: 2.298e86 },
    { key: "gas", kind: "matter", value: 2.7e80, up: 2.1e80, down: 2.1e80 },
    { key: "stars", kind: "matter", value: 3.5e78, up: 1.7e78, down: 1.7e78 },
  ],
};

export const budgetTotal = (scheme: BudgetScheme): number =>
  ENTROPY_BUDGET[scheme].reduce((sum, entry) => sum + entry.value, 0);

// ─── Radiation, clouds, holes ────────────────────────────────────────────────

/** Entropy of black-body radiation per volume, 16σT³/3c, J/(K·m³). */
export const radiationEntropyDensity = (T: number): number => (16 * SIGMA_SB * T ** 3) / (3 * SPEED_OF_LIGHT);

/** Entropy S/k_B of a black hole that does not rotate, A c³/(4Għ). */
export const blackHoleEntropy = (mass: number): number => bekensteinHawkingEntropySI(mass) / BOLTZMANN_CONSTANT;

/** Temperature of a gas after the universe has grown by `growth`: T₀ · growth^(−3(γ−1)). */
export const expandedTemperature = (T0: number, growth: number, gamma: number): number =>
  T0 * growth ** (-3 * (gamma - 1));

/**
 * A cloud held together by its own gravity shrinks and warms from T1 to T2.
 * Its energy is −(3/2)NkT, so it gives off (3/2)Nk(T2 − T1), here into
 * surroundings at Ts. Heat in J, entropies in J/K.
 */
export function contractingCloud(N: number, T1: number, T2: number, Ts: number) {
  const heat = 1.5 * N * BOLTZMANN_CONSTANT * (T2 - T1);
  const cloud = -1.5 * N * BOLTZMANN_CONSTANT * Math.log(T2 / T1);
  const surroundings = heat / Ts;
  return { heat, cloud, surroundings, total: cloud + surroundings };
}

/** Mass (kg) of the hole that is as warm as its sky. Lighter holes shrink, heavier ones grow. */
export const balanceMass = (sky: number): number => hawkingTemperature(1) / sky;

/**
 * Entropy made each second by a hole in a sky of black-body radiation, in units
 * of σAT_H³, with x = T_sky/T_H. The hole changes by (in − out)/T_H; radiation
 * at T carries 4/3 of its energy divided by T.
 */
export function holeLedger(x: number) {
  const hole = x ** 4 - 1;
  const sky = (4 / 3) * (1 - x ** 3);
  return { hole, sky, total: hole + sky };
}

/** The same in W/K for a hole of this mass. */
export function holeEntropyRate(mass: number, sky: number): number {
  const T = hawkingTemperature(mass);
  return SIGMA_SB * horizonArea(mass) * T ** 3 * holeLedger(sky / T).total;
}

/** Power that a black surface as large as the horizon takes in from its sky, W. */
export const absorbedPower = (mass: number, sky: number): number => SIGMA_SB * horizonArea(mass) * sky ** 4;

// ─── Expansion with matter and a cosmological constant ───────────────────────

/** Planck 2018 (arXiv:1807.06209): H₀ = 67.4 km/s/Mpc, Ω_m = 0.315, flat. */
const H0 = 67.4e3 / 3.0856775814913673e22;
const OMEGA_M = 0.315;
const OMEGA_L = 1 - OMEGA_M;
/** Expansion rate that remains when only the cosmological constant is left, 1/s. */
export const FINAL_EXPANSION_RATE = H0 * Math.sqrt(OMEGA_L);
const AMPLITUDE = Math.cbrt(OMEGA_M / OMEGA_L);

/** Size of the universe relative to today at an age in years. Radiation is left out. */
export function scaleFactor(years: number): number {
  const x = 1.5 * FINAL_EXPANSION_RATE * years * YEAR_S;
  // sinh overflows long after the exponential form is exact.
  return x > 300 ? Infinity : AMPLITUDE * Math.sinh(x) ** (2 / 3);
}

/** Age in years at which the universe has a given size relative to today. */
export const ageAtScale = (a: number): number =>
  Math.asinh((a / AMPLITUDE) ** 1.5) / (1.5 * FINAL_EXPANSION_RATE * YEAR_S);

/** Temperature ħH/2πk_B of the radiation of a cosmic horizon, K. */
export const horizonTemperature = (rate: number): number =>
  (H_BAR * rate) / (2 * Math.PI * BOLTZMANN_CONSTANT);

/** Entropy S/k_B of a cosmic horizon of radius c/H. */
export const horizonEntropy = (rate: number): number =>
  (Math.PI * (SPEED_OF_LIGHT / rate) ** 2 * SPEED_OF_LIGHT ** 3) / (G_SI * H_BAR);

/** The coldest the sky can become if the cosmological constant stays as it is, K. */
export const SKY_FLOOR = horizonTemperature(FINAL_EXPANSION_RATE);

/** Temperature of the background radiation at an age in years, never below the floor. */
export const skyTemperature = (years: number): number => Math.max(SKY_FLOOR, T_CMB / scaleFactor(years));

/** Age in years at which the background has cooled to T. */
export const ageAtSky = (T: number): number => ageAtScale(T_CMB / T);

// ─── The far future ──────────────────────────────────────────────────────────

/** Powers of ten of years at which the eras end, from Adams and Laughlin, Rev. Mod. Phys. 69 (1997) 337. */
export const ERA_ENDS = { stars: 14, remnants: 37, holes: 100 } as const;
export type Era = "stars" | "remnants" | "holes" | "dark" | "coldRemnants";

export function eraAt(logYears: number, protonsDecay: boolean): Era {
  if (logYears < ERA_ENDS.stars) return "stars";
  if (protonsDecay) return logYears < ERA_ENDS.remnants ? "remnants" : logYears < ERA_ENDS.holes ? "holes" : "dark";
  return logYears < ERA_ENDS.holes ? "remnants" : "coldRemnants";
}

/** Largest black hole, in solar masses, that has evaporated after 10^logYears years. */
export const evaporatedMass = (logYears: number): number => massFromLifetime(10 ** logYears * YEAR_S) / M_SUN;

/** Lifetime in years of a hole of so many solar masses that takes in nothing. */
export const lifetimeYears = (solarMasses: number): number => evaporationLifetime(solarMasses * M_SUN) / YEAR_S;
