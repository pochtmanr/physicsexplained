/**
 * Maths of the figures that only dictionary articles of wave 8a, term set 3,
 * use: what a leak of heat boils away, the two layers of a helium mixture, the
 * cooling power of a dilution refrigerator, entropy as an area, and Nernst's
 * curves for the change of sulphur. SI units unless a name says otherwise.
 */
import { R_GAS } from "./ideal-gas";
import { ENTROPY_PAIRS } from "./third-law-figures";

// ---- Cryogenics: liquids that boil below 120 K ----------------------------------

export type Cryogen = "He" | "H₂" | "Ne" | "N₂" | "Ar" | "O₂" | "CH₄";

export interface CryogenData {
  /** Boiling point at one atmosphere, K. */
  boils: number;
  /** Density of the liquid there, kg/m³. */
  density: number;
  /** Heat of vaporisation there, kJ/kg. */
  latent: number;
  /** Molar mass, g/mol. */
  molar: number;
}

/** NIST Chemistry WebBook, saturated liquid and vapour at 1.01325 bar; hydrogen is normal hydrogen. */
export const CRYOGENS: Readonly<Record<Cryogen, CryogenData>> = {
  He: { boils: 4.2238, density: 124.669, latent: 20.5644, molar: 4.0026 },
  "H₂": { boils: 20.3689, density: 70.8483, latent: 448.711, molar: 2.01588 },
  Ne: { boils: 27.1, density: 1205.87, latent: 85.7883, molar: 20.1797 },
  "N₂": { boils: 77.355, density: 806.084, latent: 199.1757, molar: 28.0134 },
  Ar: { boils: 87.3021, density: 1395.4, latent: 161.1384, molar: 39.948 },
  "O₂": { boils: 90.1878, density: 1141.17, latent: 213.0562, molar: 31.9988 },
  "CH₄": { boils: 111.667, density: 422.356, latent: 510.828, molar: 16.0425 },
};
export const CRYOGEN_NAMES = Object.keys(CRYOGENS) as Cryogen[];

/** Litres of liquid that a steady leak of heat boils away in an hour. */
export function boilOff(name: Cryogen, watts: number): number {
  const { density, latent } = CRYOGENS[name];
  return (watts * 3600 * 1000) / (density * latent * 1000);
}

/** Litres of gas at one atmosphere and temperature T that one litre of liquid turns into. */
export function gasFromLitre(name: Cryogen, T = 293.15): number {
  const { density, molar } = CRYOGENS[name];
  return ((density / (molar / 1000)) * R_GAS * T) / 101325;
}

/** Least power that carries `watts` of heat from the boiling point up to a room at `room` K. */
export function leastPower(name: Cryogen, watts: number, room = 300): number {
  return (watts * (room - CRYOGENS[name].boils)) / CRYOGENS[name].boils;
}

// ---- Liquid mixtures of helium-3 and helium-4 -----------------------------------

/** Tricritical point: temperature, K, and share of helium-3. */
export const TRICRITICAL = { T: 0.867, x: 0.674 } as const;
/** Share of helium-3 that stays dissolved in helium-4 at absolute zero. */
export const DILUTE_AT_ZERO = 0.066;
/** Below this the fits end; the curves are carried on to absolute zero. */
const FIT_FLOOR = 0.15;

const diluteFit = (T: number) => {
  const d = T - TRICRITICAL.T;
  return TRICRITICAL.x - (0.209148 * d) / (d - 0.08028) + 0.960222 * d + 0.54992 * d * d;
};
const richFit = (T: number) => {
  const d = T - TRICRITICAL.T;
  return TRICRITICAL.x + 0.31617 * d ** 3 - 0.180743 * d * d - 0.746805 * d;
};

/**
 * Share of helium-3 in the lower, dilute layer at the vapour pressure.
 * Chaudhry, MIT thesis (2009), equation A.1; below 0.15 K a parabola that ends
 * at 6.6 % at absolute zero.
 */
export function diluteShare(T: number): number {
  if (T >= TRICRITICAL.T) return TRICRITICAL.x;
  if (T >= FIT_FLOOR) return diluteFit(T);
  return DILUTE_AT_ZERO + (diluteFit(FIT_FLOOR) - DILUTE_AT_ZERO) * (Math.max(0, T) / FIT_FLOOR) ** 2;
}

/** Share of helium-3 in the upper, rich layer; equation A.2, all helium-3 below 0.15 K. */
export function richShare(T: number): number {
  if (T >= TRICRITICAL.T) return TRICRITICAL.x;
  return T >= FIT_FLOOR ? Math.min(1, richFit(T)) : 1;
}

/** Temperature below which a mixture with share x of helium-3 is a superfluid; equation A.3, for x up to 0.674. */
export function lambdaTemperature(x: number): number {
  const d = x - TRICRITICAL.x;
  return TRICRITICAL.T - 2.620259 * d - 1.023726 * d * d;
}

export type MixtureState = "normal" | "superfluid" | "layers";

export interface Mixture {
  state: MixtureState;
  /** Shares of helium-3 in the lower and upper layers; both equal x when there is one liquid. */
  lower: number;
  upper: number;
  /** Fraction of all atoms that are in the upper layer. */
  upperPart: number;
}

/** What a mixture with share x of helium-3 looks like at temperature T. */
export function mixtureAt(x: number, T: number): Mixture {
  const [lower, upper] = [diluteShare(T), richShare(T)];
  if (T < TRICRITICAL.T && x > lower && x < upper) {
    return { state: "layers", lower, upper, upperPart: (x - lower) / (upper - lower) };
  }
  const superfluid = x < TRICRITICAL.x && T < lambdaTemperature(x) && x <= lower;
  const oneAbove = T >= TRICRITICAL.T && x < TRICRITICAL.x && T < lambdaTemperature(x);
  return { state: superfluid || oneAbove ? "superfluid" : "normal", lower: x, upper: x, upperPart: 0 };
}

/** Temperature at which a mixture with share x of helium-3 parts into two layers, K; null if it never does. */
export function separationTemperature(x: number): number | null {
  if (x <= DILUTE_AT_ZERO || x >= 1) return null;
  let [lo, hi]: [number, number] = [0, TRICRITICAL.T];
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (mixtureAt(x, mid).state === "layers") lo = mid;
    else hi = mid;
  }
  return lo;
}

// ---- The dilution refrigerator ---------------------------------------------------

/** Heat taken up by each mole of helium-3 that crosses, divided by T², J/(mol·K²). */
export const MIXING_COEFFICIENT = 84;

/** Cooling power at the mixing chamber in watts, with perfect heat exchangers; flow in mol/s. */
export const mixingPower = (flow: number, T: number): number => MIXING_COEFFICIENT * flow * T * T;

/** Temperature at which the machine just carries off a given load. */
export const mixingTemperature = (flow: number, watts: number): number => Math.sqrt(watts / (MIXING_COEFFICIENT * flow));

/** Volume of helium-3 gas, litres at 0 °C and one atmosphere, that passes the pump in a minute. */
export const flowInLitres = (flow: number): number => (flow * 60 * R_GAS * 273.15 * 1000) / 101325;

// ---- Entropy as an area --------------------------------------------------------------

export type AreaSolid = "copper" | "sulphur" | "quartz";
export const AREA_SOLIDS: readonly AreaSolid[] = ["copper", "sulphur", "quartz"];
/** Atoms in each formula unit. */
const ATOMS: Record<AreaSolid, number> = { copper: 1, sulphur: 1, quartz: 3 };

/** Entropy above absolute zero of the fitted solids of FIG.30a, J/(mol·K). */
export const solidEntropy = (solid: AreaSolid, T: number): number =>
  T <= 0 ? 0 : ENTROPY_PAIRS[solid === "copper" ? "classical" : solid === "sulphur" ? "sulphur" : "silica"].first(T);

/** Heat capacity over temperature, J/(mol·K²): the slope of the entropy. */
export function heatOverTemperature(solid: AreaSolid, T: number): number {
  if (T <= 0) return 0;
  const h = Math.min(0.5, T / 4);
  return (solidEntropy(solid, T + h) - solidEntropy(solid, T - h)) / (2 * h);
}

/** Heat that warmed the mole from absolute zero, J/mol: ∫T dS = TS − ∫S dT. */
export function solidHeat(solid: AreaSolid, T: number, steps = 100): number {
  if (T <= 0) return 0;
  const h = T / steps;
  let sum = solidEntropy(solid, T);
  for (let i = 1; i < steps; i++) sum += solidEntropy(solid, i * h) * (i % 2 ? 4 : 2);
  return T * solidEntropy(solid, T) - (sum * h) / 3;
}

/** The same quantity for a solid that kept the classical heat capacity 3R per mole of atoms. */
export const classicalOverTemperature = (solid: AreaSolid, T: number): number => (3 * R_GAS * ATOMS[solid]) / T;

// ---- Nernst's curves for sulphur ---------------------------------------------------------

/** Molar mass of sulphur, kg/mol, and the thermochemical calorie, J. */
const SULPHUR_MOLAR = 0.03206;
const CALORIE = 4.184;
const perMole = (calPerGram: number) => calPerGram * CALORIE * SULPHUR_MOLAR * 1000;

/**
 * Heat given off when monoclinic sulphur turns into rhombic, as Nernst (1914)
 * and Planck (1912) wrote it after Brønsted's measurements:
 * U = 1.57 + 1.15·10⁻⁵ T² calories per gram. Here per mole of atoms, in joules.
 */
export const SULPHUR_HEAT = { zero: perMole(1.57), rise: perMole(1.15e-5) } as const;
/** Change point measured directly, as quoted by Planck, K. */
export const SULPHUR_MEASURED = 368.4;

/** Heat given off at temperature T, J/mol. */
export const changeHeat = (T: number): number => SULPHUR_HEAT.zero + SULPHUR_HEAT.rise * T * T;

/**
 * Greatest work the change can do, J/mol, if the two crystals differ in entropy
 * by `left` J/(mol·K) at absolute zero. It solves U = A − T dA/dT for every `left`.
 */
export const changeWork = (T: number, left = 0): number => SULPHUR_HEAT.zero - left * T - SULPHUR_HEAT.rise * T * T;

/** Entropy of monoclinic above rhombic sulphur, J/(mol·K). */
export const changeEntropy = (T: number, left = 0): number => left + 2 * SULPHUR_HEAT.rise * T;

/** Temperature at which the work is zero and the two crystals are in balance, K. */
export function changePoint(left = 0): number {
  const { zero, rise } = SULPHUR_HEAT;
  return (-left + Math.sqrt(left * left + 4 * rise * zero)) / (2 * rise);
}
