/**
 * Maths of the dictionary figures of wave 4, term set 2: many copies of one
 * small system, the states of a small solid with a fixed energy, two parts of
 * one gas, a ball of water of any size, and two bodies counted as one.
 *
 * React-free; the iOS port mirrors this file.
 */
import { ATOMIC_MASS_UNIT, G_SI } from "../constants";
import { AVOGADRO } from "./avogadro";
import { R_GAS } from "./calorimetry";
import { binomial } from "./multiplicity";
import { sackurTetrode } from "./partition-function";
import { createRng } from "./random";

// ---- Ensemble: copies of one small system ------------------------------------

export const COPIES = {
  molecules: 8,
  max: 60,
  /** Length of the run, s, and the number of stored steps. */
  duration: 20,
  steps: 400,
  /** Crossings of one molecule per second. */
  rate: 1.5,
  seed: 1902,
} as const;

/**
 * For every copy, one row per step: which molecules are in the first half (one
 * bit each). Every molecule starts in either half with equal chance and, when
 * the wall is open, crosses at random times at a steady rate. With the wall
 * closed nothing ever crosses.
 */
export function copiesRun(open: boolean): Uint8Array[] {
  const { molecules, max, duration, steps, rate, seed } = COPIES;
  // Chance that a molecule has changed sides after one step, any number of crossings included.
  const swap = open ? (1 - Math.exp((-2 * rate * duration) / steps)) / 2 : 0;
  return Array.from({ length: max }, (_, c) => {
    const rng = createRng(seed + 7919 * c);
    const path = new Uint8Array(steps + 1);
    let bits = Math.floor(rng() * 2 ** molecules);
    path[0] = bits;
    for (let s = 1; s <= steps; s++) {
      for (let m = 0; m < molecules; m++) if (rng() < swap) bits ^= 1 << m;
      path[s] = bits;
    }
    return path;
  });
}

/** Molecules in the first half. */
export function countBits(bits: number): number {
  let n = 0;
  for (let b = bits; b; b &= b - 1) n++;
  return n;
}

export const copyStep = (time: number) =>
  Math.min(COPIES.steps, Math.max(0, Math.round((time / COPIES.duration) * COPIES.steps)));

/** Mean count of one copy from the start up to every step. */
export function averageOverTime(path: Uint8Array): number[] {
  let sum = 0;
  return Array.from(path, (bits, s) => (sum += countBits(bits)) / (s + 1));
}

/** Mean count of the first `copies` copies at every step. */
export function averageOverCopies(run: readonly Uint8Array[], copies: number): number[] {
  return Array.from({ length: COPIES.steps + 1 }, (_, s) => {
    let sum = 0;
    for (let c = 0; c < copies; c++) sum += countBits(run[c][s]);
    return sum / copies;
  });
}

// ---- Microcanonical ensemble: every state of a small solid -------------------

/** All ways of placing `quanta` equal portions on `oscillators`, sorted by what the first one holds. */
export function statesOfSolid(oscillators: number, quanta: number): number[][] {
  if (oscillators === 1) return [[quanta]];
  const out: number[][] = [];
  for (let first = 0; first <= quanta; first++) {
    for (const rest of statesOfSolid(oscillators - 1, quanta - first)) out.push([first, ...rest]);
  }
  return out;
}

/** Number of those states. */
export const solidStates = (oscillators: number, quanta: number) => binomial(quanta + oscillators - 1, quanta);

/** Share of the states in which one chosen oscillator holds n quanta. */
export function shareHolding(oscillators: number, quanta: number, n: number): number {
  if (n < 0 || n > quanta) return 0;
  if (oscillators === 1) return n === quanta ? 1 : 0;
  return solidStates(oscillators - 1, quanta - n) / solidStates(oscillators, quanta);
}

/** The same share in a solid without end, with the same mean energy per oscillator: it falls by one factor per quantum. */
export const shareInHugeSolid = (mean: number, n: number) => (1 / (1 + mean)) * (mean / (1 + mean)) ** n;

// ---- Extensive and intensive: two parts of one gas ---------------------------

/** Argon at 300 K and 1 bar, taken as an ideal gas. */
export const ARGON = { molarMass: 39.948, temperature: 300, pressure: 1e5 } as const;

export interface GasPart {
  /** g, L, J, J/K, J/K */
  mass: number;
  volume: number;
  energy: number;
  heatCapacity: number;
  entropy: number;
  /** K, bar, g/L */
  temperature: number;
  pressure: number;
  density: number;
}

/** Everything about `moles` of argon in that state. Energy is the kinetic energy of the atoms. */
export function argonPart(moles: number): GasPart {
  const { molarMass, temperature: T, pressure } = ARGON;
  const volume = (moles * R_GAS * T) / pressure;
  const mass = moles * molarMass;
  return {
    mass,
    volume: volume * 1000,
    energy: 1.5 * moles * R_GAS * T,
    heatCapacity: 1.5 * moles * R_GAS,
    entropy: sackurTetrode(T, molarMass * ATOMIC_MASS_UNIT, volume, moles * AVOGADRO),
    temperature: T,
    pressure: pressure / 1e5,
    density: mass / (volume * 1000),
  };
}

// ---- Where extensivity fails: a ball of water --------------------------------

/** Water at 25 °C: density kg/m³, surface tension J/m², heat of evaporation J/kg (44.0 kJ/mol), g/mol. */
export const WATER_BALL = { density: 997, tension: 0.07197, evaporation: 44.0e6 / 18.015, molarMass: 18.015 } as const;

/** Energy of the surface as a share of the energy that evaporates the ball. Falls as 1/r. */
export const surfaceShare = (r: number) => (3 * WATER_BALL.tension) / (WATER_BALL.density * r * WATER_BALL.evaporation);

/** Energy that pulls the ball apart against its own gravity, (3/5)GM²/r, as the same kind of share. Grows as r². */
export const gravityShare = (r: number) =>
  (0.8 * Math.PI * G_SI * WATER_BALL.density * r * r) / WATER_BALL.evaporation;

/** Energy per molecule that takes the ball apart, against a huge flat piece without gravity. */
export const bindingPerMolecule = (r: number) => 1 - surfaceShare(r) + gravityShare(r);

/** What that energy is multiplied by when the amount of water is doubled. Extensive means 2. */
export const doublingFactor = (r: number) => (2 * bindingPerMolecule(r * Math.cbrt(2))) / bindingPerMolecule(r);

export const moleculesInBall = (r: number) =>
  ((4 / 3) * Math.PI * r ** 3 * WATER_BALL.density * 1000 * AVOGADRO) / WATER_BALL.molarMass;

// ---- Intensive: two bodies counted as one ------------------------------------

export type JoinedCase = "temperature" | "density" | "pressure";

/**
 * Weight that one unit of size carries in the mean. Temperature: 1 kg of water
 * and 1 kg of copper, by heat capacity in J/K. Density: 1 L of cork and 1 L of
 * iron, by volume. Pressure: 1 L of a gas on each side, by volume.
 */
export const JOINED: Record<JoinedCase, { weightA: number; weightB: number; a: number; b: number; min: number; max: number }> = {
  temperature: { weightA: 4186, weightB: 385, a: 20, b: 80, min: 0, max: 100 },
  density: { weightA: 1, weightB: 1, a: 0.24, b: 7.87, min: 0, max: 8 },
  pressure: { weightA: 1, weightB: 1, a: 1, b: 5, min: 0, max: 6 },
};

export interface Joined {
  /** Part of the weight that body B carries, 0 to 1. */
  shareB: number;
  value: number;
  plainMean: number;
}

/** The value of the pair: the mean of the two, each weighted by its share. */
export function joinBodies(kind: JoinedCase, sizeA: number, sizeB: number, b: number = JOINED[kind].b): Joined {
  const c = JOINED[kind];
  const wA = sizeA * c.weightA;
  const wB = sizeB * c.weightB;
  const shareB = wB / (wA + wB);
  return { shareB, value: c.a + (b - c.a) * shareB, plainMean: (c.a + b) / 2 };
}
