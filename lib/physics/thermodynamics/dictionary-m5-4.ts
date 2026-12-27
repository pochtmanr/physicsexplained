/**
 * Dictionary figures of wave 5, term set 4: equal squares, one wave of a chain
 * of atoms and its quanta, and the Debye solid (the fit to measured heat
 * capacities and the modes that are awake). React-free; the iOS port mirrors
 * this file.
 *
 * Measured heat capacities: R. J. Corruccini and J. J. Gniewek, "Specific
 * Heats and Enthalpies of Technical Solids at Low Temperatures", NBS Monograph
 * 21 (1960), table 4, constant pressure, J/(g·K). Debye temperatures: the
 * charter's 105, 343 and 2230 K, with 428 K for aluminium.
 */
import { BOLTZMANN_CONSTANT, ELECTRON_VOLT, PLANCK_CONSTANT } from "../constants";
import { einsteinFactor } from "./equipartition";
import { EINSTEIN_TO_DEBYE } from "./einstein-solid";
import { THREE_R, substance } from "./heat-capacity";

/** Composite Simpson rule over an even number of steps. */
function simpson(f: (x: number) => number, from: number, to: number, steps = 400): number {
  const h = (to - from) / steps;
  let sum = f(from) + f(to);
  for (let i = 1; i < steps; i++) sum += f(from + i * h) * (i % 2 === 1 ? 4 : 2);
  return (sum * h) / 3;
}

// ---- Equal squares ---------------------------------------------------------

/** k_BT in millielectronvolts. */
export const thermalMeV = (T: number): number => ((BOLTZMANN_CONSTANT * T) / ELECTRON_VOLT) * 1000;

/** The reference temperature of the figure, K, and k_BT there, meV: the unit of energy. */
export const SQUARE_T0 = 300;
export const SQUARE_E0 = thermalMeV(SQUARE_T0);

/** The energy may go as the square of x or, for comparison, as its fourth power. */
export type EnergyPower = 2 | 4;

/** E = ½ a |x|^p, meV, with a in units that make a = 1, x = 1 an energy of ½ k_B · 300 K. */
export const squareEnergy = (a: number, x: number, power: EnergyPower): number =>
  0.5 * a * Math.abs(x) ** power * SQUARE_E0;

/** Boltzmann factor of x, 1 at x = 0. */
export const squareWeight = (a: number, x: number, T: number, power: EnergyPower): number =>
  Math.exp(-squareEnergy(a, x, power) / thermalMeV(T));

/** Mean energy, meV, summed over all x with the Boltzmann factor as weight. */
export function squareMeanEnergy(a: number, T: number, power: EnergyPower): number {
  const end = (80 * (T / SQUARE_T0) / a) ** (1 / power);
  const top = simpson((x) => squareEnergy(a, x, power) * squareWeight(a, x, T, power), 0, end, 1200);
  return top / simpson((x) => squareWeight(a, x, T, power), 0, end, 1200);
}

/** The x at which the energy equals its own average. For a square this is the root-mean-square value of x. */
export function typicalX(a: number, T: number, power: EnergyPower): number {
  return ((2 * squareMeanEnergy(a, T, power)) / (a * SQUARE_E0)) ** (1 / power);
}

// ---- A wave in a chain of atoms, and its quanta ----------------------------

/** Atoms drawn, and spacings between the first and the last. */
export const CHAIN_ATOMS = 25;
export const CHAIN_LENGTH = CHAIN_ATOMS - 1;
/** Waves that fit along the chain: 1 to 12, the last with neighbours moving against each other. */
export const CHAIN_MAX_WAVES = CHAIN_LENGTH / 2;
export const CHAIN_MAX_PHONONS = 5;

/** Highest frequency of the chain, Hz: that of a solid with copper's Debye temperature, 343 K. */
export const CHAIN_TOP_FREQUENCY = debyeFrequency(343);

/** Phase step from one atom to the next, radians. */
export const chainPhase = (waves: number): number => (2 * Math.PI * waves) / CHAIN_LENGTH;

/** Frequency, Hz: ν = ν_max sin(ka/2), the dispersion relation of equal masses on equal springs. */
export const chainFrequency = (waves: number): number => CHAIN_TOP_FREQUENCY * Math.sin(chainPhase(waves) / 2);

/** Frequency the wave would have if every wave ran at the speed of the longest ones, Hz. */
export const chainSoundFrequency = (waves: number): number => (CHAIN_TOP_FREQUENCY * chainPhase(waves)) / 2;

/** Energy hν of one quantum in meV, and the temperature hν/k_B in kelvin. */
export const quantumMeV = (frequency: number): number => ((PLANCK_CONSTANT * frequency) / ELECTRON_VOLT) * 1000;
export const quantumKelvin = (frequency: number): number => (PLANCK_CONSTANT * frequency) / BOLTZMANN_CONSTANT;

/** Energy of the wave with n phonons, meV: (n + ½) hν. */
export const chainEnergy = (waves: number, phonons: number): number => (phonons + 0.5) * quantumMeV(chainFrequency(waves));

/** Mean number of phonons in a vibration of frequency ν (Hz) at temperature T: 1/(e^{hν/k_BT} − 1). */
export const meanPhonons = (frequency: number, T: number): number => 1 / Math.expm1(quantumKelvin(frequency) / T);

/**
 * Size of the motion against the largest one drawn, 0 to 1. The mean square of
 * the displacement is proportional to energy over frequency squared, so it goes
 * as √((n + ½)/ν); the longest wave with the most phonons is the reference.
 */
export function chainAmplitude(waves: number, phonons: number): number {
  const size = (m: number, n: number) => Math.sqrt((n + 0.5) / chainFrequency(m));
  return size(waves, phonons) / size(1, CHAIN_MAX_PHONONS);
}

// ---- The Debye solid -------------------------------------------------------

/** Cut-off frequency ν_D = k_Bθ_D/h, Hz. */
export function debyeFrequency(theta: number): number {
  return (BOLTZMANN_CONSTANT * theta) / PLANCK_CONSTANT;
}

/** C/3R of a Debye solid at reduced temperature t = T/θ_D. */
export function debyeRatio(t: number): number {
  if (!(t > 0)) return 0;
  // 3t³ ∫ x⁴eˣ/(eˣ−1)² dx from 0 to 1/t; the integrand is negligible past 60.
  return 3 * t ** 3 * simpson((x) => (x === 0 ? 0 : x * x * einsteinFactor(x, 1)), 0, Math.min(1 / t, 60));
}

/** Molar heat capacity of a Debye solid, J/(mol·K). */
export const debyeMolarHeat = (T: number, theta: number): number => THREE_R * debyeRatio(T / theta);

/** The T³ law, C/3R = (4π⁴/5) t³. */
export const debyeCubeRatio = (t: number): number => ((4 * Math.PI ** 4) / 5) * t ** 3;

/** Einstein's model with θ = θ_D·∛(π/6), as C/3R against T/θ_D. */
export const einsteinAgainstDebye = (t: number): number => einsteinFactor(EINSTEIN_TO_DEBYE, t);

export type DebyeSolidId = "lead" | "copper" | "aluminium" | "diamond";

export interface DebyeSolid {
  id: DebyeSolidId;
  /** Debye temperature from the heat capacity near absolute zero, K. */
  theta: number;
  /** [temperature K, measured C_P J/(g·K)] */
  measured: readonly (readonly [number, number])[];
}

export const DEBYE_SOLIDS: readonly DebyeSolid[] = [
  {
    id: "lead",
    theta: 105,
    measured: [
      [10, 0.0137], [15, 0.0335], [20, 0.0531], [30, 0.0796], [40, 0.0944], [50, 0.103], [70, 0.112],
      [100, 0.118], [140, 0.121], [200, 0.125], [260, 0.128], [300, 0.13],
    ],
  },
  {
    id: "copper",
    theta: 343,
    measured: [
      [15, 0.0027], [20, 0.0077], [30, 0.027], [40, 0.06], [50, 0.099], [70, 0.173],
      [100, 0.254], [140, 0.313], [200, 0.356], [260, 0.376], [300, 0.386],
    ],
  },
  {
    id: "aluminium",
    theta: 428,
    measured: [
      [20, 0.0089], [30, 0.0315], [40, 0.0775], [50, 0.142], [70, 0.287],
      [100, 0.481], [140, 0.654], [200, 0.797], [260, 0.869], [300, 0.902],
    ],
  },
  {
    id: "diamond",
    theta: 2230,
    measured: [
      [50, 0.00195], [70, 0.00592], [100, 0.0204], [140, 0.0658], [200, 0.195], [260, 0.38], [300, 0.518],
    ],
  },
];

export const debyeSolid = (id: DebyeSolidId): DebyeSolid => DEBYE_SOLIDS.find((s) => s.id === id)!;

/** Measured points as [K, J/(mol·K)]. */
export const debyeData = (id: DebyeSolidId): { T: number; c: number }[] =>
  debyeSolid(id).measured.map(([T, c]) => ({ T, c: c * substance(id).molarMass }));

/** Root-mean-square distance between a Debye curve and the measured points, J/(mol·K). */
export function debyeMiss(id: DebyeSolidId, theta: number): number {
  const data = debyeData(id);
  return Math.sqrt(data.reduce((sum, p) => sum + (debyeMolarHeat(p.T, theta) - p.c) ** 2, 0) / data.length);
}

/** Whole-kelvin Debye temperature whose curve passes closest to the measured points. */
export function bestDebyeTemperature(id: DebyeSolidId): number {
  // The distance has one minimum, so the interval can be cut in three until it closes.
  let lo = 40;
  let hi = 2500;
  while (hi - lo > 2) {
    const third = Math.floor((hi - lo) / 3);
    if (debyeMiss(id, lo + third) < debyeMiss(id, hi - third)) hi -= third;
    else lo += third;
  }
  let best = lo;
  for (let theta = lo + 1; theta <= hi; theta++) if (debyeMiss(id, theta) < debyeMiss(id, best)) best = theta;
  return best;
}

/** Vibrations per atom at the share y = ν/ν_D of the cut-off, per unit of y: 9y², three in all. */
export const modeDensity = (y: number): number => 9 * y * y;

/** The share of k_B each vibration at y takes, times how many there are: its area is C/R per mole. */
export const awakeDensity = (y: number, t: number): number => (t > 0 ? modeDensity(y) * einsteinFactor(y, t) : 0);

/** Phonons per atom and unit of y at reduced temperature t. */
export const phononDensity = (y: number, t: number): number => (y > 0 && t > 0 ? modeDensity(y) / Math.expm1(y / t) : 0);

/** Phonons per atom in a Debye solid at reduced temperature t. */
export const phononsPerAtom = (t: number): number => simpson((y) => phononDensity(y, t), 0, 1, 800);
