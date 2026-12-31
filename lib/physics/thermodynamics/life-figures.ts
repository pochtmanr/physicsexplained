/**
 * Maths of thermodynamics/thermodynamics-meets-life (FIG.33) and its problems.
 * Pure TypeScript, SI units unless a name says otherwise. React-free, to be mirrored on iOS.
 *
 * Sources (opened 2026-12-31):
 *  - sunlight 1361 W/m² and albedo 0.30: the values of the live page how-heat-travels;
 *  - standard free energies at pH 7 and red-cell concentrations: en.wikipedia.org/wiki/Glycolysis
 *    (after Garrett and Grisham, Biochemistry); its table gives −34 kJ/mol for the coupled reaction;
 *  - four ATP for each amino acid joined: Kempes et al., arXiv:1706.05043;
 *  - heat carried by rolls: Malkus and Veronis's result for two rigid plates, as printed in
 *    N. Lior et al., "A theoretically based correlation for natural convection in horizontal
 *    rectangular enclosures" (seas.upenn.edu/~lior), equation 13.
 */
import { BOLTZMANN_CONSTANT, EARTH_RADIUS_M, STEFAN_BOLTZMANN } from "@/lib/physics/constants";
import { R_GAS } from "./ideal-gas";
import { RAYLEIGH_CRITICAL, waterLayerRayleigh } from "./heat-transfer";
import { MAMMAL_METABOLISM } from "./mammal-metabolism";
import { createRng } from "./random";

// ── FIG.33a: sunlight in, infrared out ──────────────────────────────────────

/** Effective temperature of the Sun, K (IAU nominal value). */
export const SUN_TEMPERATURE = 5772;
/** Sunlight on one square metre facing the Sun at the Earth's distance, W/m². */
export const SUNLIGHT_AT_EARTH = 1361;
export const EARTH_ALBEDO = 0.3;

/** Entropy carried each second by black-body radiation of power P and temperature T: 4P/3T, W/K. */
export function radiationEntropyFlow(power: number, T: number): number {
  return (4 * power) / (3 * T);
}

export interface PlanetBudget {
  /** Sunlight absorbed by the whole planet, W; the same power leaves as infrared. */
  power: number;
  /** Temperature at which the planet radiates what it absorbs, K. */
  temperature: number;
  entropyIn: number;
  entropyOut: number;
  /** entropyOut / entropyIn, which is also infrared photons sent out for each photon of sunlight absorbed. */
  ratio: number;
}

/** Budget of an Earth-sized planet with this albedo at `distance` astronomical units from the Sun. */
export function planetBudget(albedo: number, distance = 1): PlanetBudget {
  const flux = (SUNLIGHT_AT_EARTH / distance ** 2) * (1 - albedo);
  const power = Math.PI * EARTH_RADIUS_M ** 2 * flux;
  const temperature = (flux / (4 * STEFAN_BOLTZMANN)) ** 0.25;
  const entropyIn = radiationEntropyFlow(power, SUN_TEMPERATURE);
  const entropyOut = radiationEntropyFlow(power, temperature);
  return { power, temperature, entropyIn, entropyOut, ratio: entropyOut / entropyIn };
}

// ── FIG.33b: power against mass ─────────────────────────────────────────────

const mean = (values: readonly number[]) => values.reduce((a, b) => a + b, 0) / values.length;
const LOG_MASS = MAMMAL_METABOLISM.map(([m]) => Math.log10(m));
const LOG_POWER = MAMMAL_METABOLISM.map(([, p]) => Math.log10(p));
const MID_MASS = mean(LOG_MASS);
const MID_POWER = mean(LOG_POWER);

/** Exponent of the least-squares line through all the points, both axes logarithmic. */
export const FITTED_EXPONENT =
  LOG_MASS.reduce((s, x, i) => s + (x - MID_MASS) * (LOG_POWER[i] - MID_POWER), 0) /
  LOG_MASS.reduce((s, x) => s + (x - MID_MASS) ** 2, 0);

/** Power in W at `massKg` on the best line with the exponent held at `exponent`. */
export function metabolicPower(massKg: number, exponent: number): number {
  return 10 ** (MID_POWER + exponent * (Math.log10(massKg) - MID_MASS));
}

/** Typical factor by which an animal lies above or below that line (root mean square, logarithmic). */
export function metabolicScatter(exponent: number): number {
  return 10 ** Math.sqrt(mean(LOG_MASS.map((x, i) => (LOG_POWER[i] - MID_POWER - exponent * (x - MID_MASS)) ** 2)));
}

/** Animals of the data set that the figure names: index into MAMMAL_METABOLISM. */
export const NAMED_MAMMALS = { mouse: 47, human: 406, elephant: 421 } as const;

// ── FIG.33c: ATP drives an uphill reaction ──────────────────────────────────

export const BODY_TEMPERATURE = 310.15;
/** Standard free energies at pH 7, kJ/mol. */
export const ATP_STANDARD = -30.5;
export const GLUCOSE_PHOSPHATE_STANDARD = 13.8;
/** Human red blood cell, mol/L. */
export const RED_CELL = { atp: 1.85e-3, adp: 0.14e-3, phosphate: 1.0e-3, glucose: 5.0e-3, g6p: 0.083e-3 } as const;

const RT = (R_GAS * BODY_TEMPERATURE) / 1000;

/** ΔG = ΔG° + RT ln Q, kJ/mol. */
export function reactionFreeEnergy(standard: number, quotient: number, T = BODY_TEMPERATURE): number {
  return standard + ((R_GAS * T) / 1000) * Math.log(quotient);
}

/** ATP + water → ADP + phosphate, for a ratio [ATP]/[ADP], kJ/mol. */
export function atpFreeEnergy(ratio: number, phosphate = RED_CELL.phosphate): number {
  return reactionFreeEnergy(ATP_STANDARD, phosphate / ratio);
}

/** Glucose + phosphate → glucose 6-phosphate + water, for a ratio [G6P]/[glucose], kJ/mol. */
export function glucosePhosphateFreeEnergy(ratio: number, phosphate = RED_CELL.phosphate): number {
  return reactionFreeEnergy(GLUCOSE_PHOSPHATE_STANDARD, ratio / phosphate);
}

/** Ratio [ATP]/[ADP] at which ATP is in equilibrium with its products and can drive nothing. */
export function atpEquilibriumRatio(phosphate = RED_CELL.phosphate): number {
  return phosphate * Math.exp(ATP_STANDARD / RT);
}

/** Highest [G6P]/[glucose] that can be reached without ATP, and with it at a ratio [ATP]/[ADP]. */
export function highestProductRatio(atpRatio: number | null, phosphate = RED_CELL.phosphate): number {
  const alone = phosphate * Math.exp(-GLUCOSE_PHOSPHATE_STANDARD / RT);
  return atpRatio === null ? alone : alone * Math.exp(-atpFreeEnergy(atpRatio, phosphate) / RT);
}

// ── Cost of information ─────────────────────────────────────────────────────

/** Least free energy to pick one of `choices` equally likely symbols at T: kT ln(choices), J. */
export function selectionCost(choices: number, T: number): number {
  return BOLTZMANN_CONSTANT * T * Math.log(choices);
}

// ── FIG.33d: rolls above a threshold ────────────────────────────────────────

/** The layer of the figure: water at 20 °C on average, between two plates. */
export const LAYER = {
  /** m */
  depth: 0.005,
  /** K */
  meanTemperature: 293.15,
  /** Thermal conductivity of water at 20 °C, W/(m·K). */
  conductivity: 0.598,
} as const;

/** Heat carried through the layer divided by what conduction alone would carry. Holds up to about ten times the threshold. */
export function rollNusselt(rayleigh: number): number {
  return rayleigh <= RAYLEIGH_CRITICAL ? 1 : 1 + 1.446 * (1 - RAYLEIGH_CRITICAL / rayleigh);
}

export interface LayerState {
  rayleigh: number;
  /** How far beyond the threshold: Ra/Ra_c − 1. */
  excess: number;
  nusselt: number;
  /** Heat flow, W/m². */
  flux: number;
  /** Entropy made in the layer, W/(m²·K), and what conduction alone would make. */
  entropy: number;
  entropyConduction: number;
}

export function layerState(deltaT: number): LayerState {
  const rayleigh = waterLayerRayleigh(deltaT, LAYER.depth);
  const nusselt = rollNusselt(rayleigh);
  const conduction = (LAYER.conductivity * deltaT) / LAYER.depth;
  const cold = LAYER.meanTemperature - deltaT / 2;
  const hot = LAYER.meanTemperature + deltaT / 2;
  const entropyConduction = conduction * (1 / cold - 1 / hot);
  return {
    rayleigh,
    excess: rayleigh / RAYLEIGH_CRITICAL - 1,
    nusselt,
    flux: conduction * nusselt,
    entropy: entropyConduction * nusselt,
    entropyConduction,
  };
}

/**
 * The layer seen from above, in the Swift–Hohenberg model: u is the upward or
 * downward flow at half depth, and
 *   ∂u/∂t = εu − (1 + ∇²)²u − u³.
 * Lengths are such that one pair of rolls is 2π long, which stands for twice the
 * depth of the layer. A model of the pattern, not a solution of the flow.
 */
export interface RollField {
  columns: number;
  rows: number;
  u: Float64Array;
  /** Scratch space for one step. */
  a: Float64Array;
  b: Float64Array;
}

/** Cells of the grid for one pair of rolls. */
export const CELLS_PER_PAIR = 8;
const H = (2 * Math.PI) / CELLS_PER_PAIR;
/** Longest stable explicit step is about 0.0139 for this grid. */
export const ROLL_STEP = 0.0125;

/** A layer at rest, but for small random disturbances. */
export function restingLayer(columns: number, rows: number, seed: number, size = 0.02): RollField {
  const rng = createRng(seed);
  const n = columns * rows;
  const u = new Float64Array(n);
  for (let i = 0; i < n; i++) u[i] = size * (2 * rng() - 1);
  return { columns, rows, u, a: new Float64Array(n), b: new Float64Array(n) };
}

/** out = v + ∇²v with mirrored edges (nine-point Laplacian). */
function onePlusLaplacian(v: Float64Array, out: Float64Array, columns: number, rows: number) {
  const k = 1 / (6 * H * H);
  for (let r = 0; r < rows; r++) {
    const up = (r === 0 ? 0 : r - 1) * columns;
    const mid = r * columns;
    const down = (r === rows - 1 ? r : r + 1) * columns;
    for (let c = 0; c < columns; c++) {
      const w = c === 0 ? 0 : c - 1;
      const e = c === columns - 1 ? c : c + 1;
      out[mid + c] =
        v[mid + c] +
        k *
          (4 * (v[up + c] + v[down + c] + v[mid + w] + v[mid + e]) +
            v[up + w] + v[up + e] + v[down + w] + v[down + e] -
            20 * v[mid + c]);
    }
  }
}

/** Advances the pattern by `steps` explicit steps, in place. */
export function stepRolls(field: RollField, excess: number, steps: number, dt = ROLL_STEP): void {
  const { u, a, b, columns, rows } = field;
  for (let s = 0; s < steps; s++) {
    onePlusLaplacian(u, a, columns, rows);
    onePlusLaplacian(a, b, columns, rows);
    for (let i = 0; i < u.length; i++) u[i] += dt * ((excess - u[i] * u[i]) * u[i] - b[i]);
  }
}

/** Root-mean-square strength of the pattern. */
export function rollStrength(field: RollField): number {
  let sum = 0;
  for (const v of field.u) sum += v * v;
  return Math.sqrt(sum / field.u.length);
}
