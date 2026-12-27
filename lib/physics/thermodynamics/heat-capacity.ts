/**
 * FIG.03 HEAT CAPACITY AND CALORIMETRY: data and formulas for the three
 * figures of the page (bar chart, method of mixtures, two cylinders).
 *
 * Units: grams, J/(g·K), °C for the mixture; moles, J/(mol·K), kelvin for the
 * gas. React-free. The iOS port mirrors this file.
 *
 * Sources of the numbers: docs/thermodynamics/charter.md §3 for the specific
 * heats of water, ice and the five metals; the table of specific heat
 * capacities (CRC values, 25 °C) for ethanol and diamond; standard atomic
 * weights for the molar masses.
 */
import { R_GAS } from "./calorimetry";

/** Dulong and Petit's value for a solid element, 3R, J/(mol·K). */
export const THREE_R = 3 * R_GAS;

export type SubstanceId =
  | "water"
  | "ethanol"
  | "ice"
  | "aluminium"
  | "diamond"
  | "iron"
  | "copper"
  | "mercury"
  | "lead";

export interface HeatSubstance {
  id: SubstanceId;
  /** Specific heat near room temperature (ice: just below 0 °C), J/(g·K). */
  specificHeat: number;
  /** Mass of one mole of formula units, g/mol. */
  molarMass: number;
  /** Atoms in one formula unit: 1 for an element, 3 for H₂O, 9 for C₂H₅OH. */
  atoms: number;
  state: "solid" | "liquid";
  /** Density at room temperature, g/cm³; given for the calorimeter's metals. */
  density?: number;
}

/** The nine substances of the bar chart, from the largest specific heat down. */
export const HEAT_SUBSTANCES: readonly HeatSubstance[] = [
  { id: "water", specificHeat: 4.186, molarMass: 18.015, atoms: 3, state: "liquid" },
  { id: "ethanol", specificHeat: 2.44, molarMass: 46.069, atoms: 9, state: "liquid" },
  { id: "ice", specificHeat: 2.09, molarMass: 18.015, atoms: 3, state: "solid" },
  { id: "aluminium", specificHeat: 0.897, molarMass: 26.982, atoms: 1, state: "solid", density: 2.7 },
  { id: "diamond", specificHeat: 0.509, molarMass: 12.011, atoms: 1, state: "solid" },
  { id: "iron", specificHeat: 0.449, molarMass: 55.845, atoms: 1, state: "solid", density: 7.87 },
  { id: "copper", specificHeat: 0.385, molarMass: 63.546, atoms: 1, state: "solid", density: 8.96 },
  { id: "mercury", specificHeat: 0.14, molarMass: 200.59, atoms: 1, state: "liquid", density: 13.55 },
  { id: "lead", specificHeat: 0.13, molarMass: 207.2, atoms: 1, state: "solid", density: 11.34 },
];

export function substance(id: SubstanceId): HeatSubstance {
  const found = HEAT_SUBSTANCES.find((s) => s.id === id);
  if (!found) throw new Error(`unknown substance ${id}`);
  return found;
}

/** Heat capacity of one mole of atoms, c·M / atoms, J/(mol·K). For an element this is the molar heat capacity. */
export function heatPerMoleOfAtoms(s: HeatSubstance): number {
  return (s.specificHeat * s.molarMass) / s.atoms;
}

/** The same as a multiple of 3R: 1 where the Dulong–Petit law holds exactly. */
export function dulongPetitRatio(s: HeatSubstance): number {
  return heatPerMoleOfAtoms(s) / THREE_R;
}

/** Mean mass of one mole of atoms, M / atoms, g/mol. */
export function meanAtomicMass(s: HeatSubstance): number {
  return s.molarMass / s.atoms;
}

/** Temperature rise from Q = m c ΔT. Mass in g, c in J/(g·K), heat in J; returns K. */
export function temperatureRise(heat: number, mass: number, specificHeat: number): number {
  if (!(mass > 0) || !(specificHeat > 0)) throw new RangeError("mass and specific heat must be positive");
  return heat / (mass * specificHeat);
}

// ── Method of mixtures ──────────────────────────────────────────────────────

/** The calorimeter of FIG.03b: 200 g of water at 20 °C in a cup 7 cm across. */
export const CUP_WATER_MASS = 200;
export const CUP_WATER_TEMPERATURE = 20;
export const WATER_SPECIFIC_HEAT = 4.186;
/** Inner diameter and height of the cup, cm. */
export const CUP_DIAMETER = 7;
export const CUP_HEIGHT = 9;
/** Boiling water is the usual way to heat the sample, so 100 °C is the ceiling. */
export const BLOCK_MAX_TEMPERATURE = 100;

export const CALORIMETER_METALS: readonly SubstanceId[] = ["aluminium", "iron", "copper", "lead"];

export interface MixtureBody {
  /** g */
  mass: number;
  /** J/(g·K) */
  specificHeat: number;
  /** °C */
  temperature: number;
}

/**
 * Final temperature of two bodies that exchange heat only with each other:
 * m₁c₁(T₁ − T) = m₂c₂(T − T₂), so T is the mean weighted by heat capacity.
 */
export function mixtureFinalTemperature(a: MixtureBody, b: MixtureBody): number {
  const ca = a.mass * a.specificHeat;
  const cb = b.mass * b.specificHeat;
  if (!(ca > 0) || !(cb > 0)) throw new RangeError("each body needs a positive heat capacity");
  return (ca * a.temperature + cb * b.temperature) / (ca + cb);
}

/**
 * The heat balance solved for the sample's specific heat, J/(g·K).
 * `coldHeatCapacity` is everything on the cold side, J/K: water plus cup.
 */
export function specificHeatFromMixture(args: {
  sampleMass: number;
  sampleTemperature: number;
  coldHeatCapacity: number;
  coldTemperature: number;
  finalTemperature: number;
}): number {
  const fall = args.sampleTemperature - args.finalTemperature;
  if (!(args.sampleMass > 0) || fall === 0) throw new RangeError("the sample must have mass and change temperature");
  return (args.coldHeatCapacity * (args.finalTemperature - args.coldTemperature)) / (args.sampleMass * fall);
}

/** Scene seconds before the block reaches the water, and the rate at which the two then approach each other, 1/s. */
export const MIXTURE_CONTACT_TIME = 1;
export const MIXTURE_RATE = 0.85;
export const MIXTURE_DURATION = 10;

export interface MixtureState {
  /** °C */
  block: number;
  water: number;
  final: number;
  /** Heat the water has received so far, J. */
  heat: number;
}

/**
 * Temperatures `time` scene seconds into the run. Two bodies that exchange
 * heat only with each other close their gap exponentially, both at one rate;
 * the rate itself is schematic, the end point is the heat balance.
 */
export function mixtureState(block: MixtureBody, time: number, water: MixtureBody = cupWater()): MixtureState {
  const final = mixtureFinalTemperature(block, water);
  const since = Math.max(0, time - MIXTURE_CONTACT_TIME);
  const left = Math.exp(-MIXTURE_RATE * since);
  const waterNow = final + (water.temperature - final) * left;
  return {
    block: final + (block.temperature - final) * left,
    water: waterNow,
    final,
    heat: water.mass * water.specificHeat * (waterNow - water.temperature),
  };
}

export function cupWater(): MixtureBody {
  return { mass: CUP_WATER_MASS, specificHeat: WATER_SPECIFIC_HEAT, temperature: CUP_WATER_TEMPERATURE };
}

/** Side of a cube of the given mass, cm. Mass in g, density in g/cm³. */
export function cubeSide(mass: number, density: number): number {
  if (!(mass > 0) || !(density > 0)) throw new RangeError("mass and density must be positive");
  return Math.cbrt(mass / density);
}

/** Depth of the water in the cup, cm, with `submergedVolume` cm³ of metal under the surface. */
export function waterDepth(submergedVolume = 0): number {
  const area = (Math.PI * CUP_DIAMETER * CUP_DIAMETER) / 4;
  return (CUP_WATER_MASS + submergedVolume) / area;
}

// ── One mole of ideal gas, heated two ways ──────────────────────────────────

/** The gas of FIG.03c: one mole at 300 K. */
export const GAS_MOLES = 1;
export const GAS_START_TEMPERATURE = 300;

export type GasKind = "monatomic" | "diatomic";

/** C_V of an ideal gas, J/(mol·K): 3R/2 for single atoms, 5R/2 for pairs near room temperature. */
export function molarCv(kind: GasKind): number {
  return ((kind === "monatomic" ? 3 : 5) / 2) * R_GAS;
}

/** Mayer's relation, C_P = C_V + R. */
export function molarCp(kind: GasKind): number {
  return molarCv(kind) + R_GAS;
}

export interface HeatedGas {
  /** Temperature rise, K. */
  rise: number;
  /** Work done by the gas on the piston, J. */
  work: number;
  /** Rise of internal energy, J. */
  internal: number;
  /** Final volume over starting volume. */
  volumeRatio: number;
  /** Final pressure over starting pressure. */
  pressureRatio: number;
}

/** Heat Q into n moles held at fixed volume: all of it raises the internal energy. */
export function heatAtConstantVolume(
  heat: number,
  kind: GasKind,
  moles = GAS_MOLES,
  startTemperature = GAS_START_TEMPERATURE,
): HeatedGas {
  const rise = heat / (moles * molarCv(kind));
  return { rise, work: 0, internal: heat, volumeRatio: 1, pressureRatio: (startTemperature + rise) / startTemperature };
}

/** Heat Q into n moles under a free piston: W = P ΔV = nR ΔT leaves as work. */
export function heatAtConstantPressure(
  heat: number,
  kind: GasKind,
  moles = GAS_MOLES,
  startTemperature = GAS_START_TEMPERATURE,
): HeatedGas {
  const rise = heat / (moles * molarCp(kind));
  const work = moles * R_GAS * rise;
  return {
    rise,
    work,
    internal: heat - work,
    volumeRatio: (startTemperature + rise) / startTemperature,
    pressureRatio: 1,
  };
}
