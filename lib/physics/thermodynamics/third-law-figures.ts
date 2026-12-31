/**
 * Maths of the figures of FIG.30, the third law: two states of one substance
 * whose entropies meet, or fail to meet, at absolute zero; the staircase of
 * magnetic cooling; and the proton arrangements of a flat sheet of ice.
 *
 * Temperatures in kelvin, molar entropies in J/(mol·K). The cooling salt gives
 * its entropy in units of R, as in magnetic-cooling.ts.
 */

import { exactWays } from "./dictionary-m4-3";
import { einsteinFactor } from "./equipartition";
import { R_GAS } from "./ideal-gas";
import { effectiveField, FULL_ENTROPY, spinEntropy } from "./magnetic-cooling";
import { createRng, type Rng } from "./random";

const THREE_R = 3 * R_GAS;

function simpson(f: (x: number) => number, to: number, steps = 200): number {
  const h = to / steps;
  let sum = f(0) + f(to);
  for (let i = 1; i < steps; i++) sum += f(i * h) * (i % 2 ? 4 : 2);
  return (sum * h) / 3;
}

// ---- Entropy of a solid from its vibrations ------------------------------------

/** C/3R of a Debye solid at t = T/θ. */
function debyeC(t: number): number {
  return 3 * t ** 3 * simpson((x) => (x === 0 ? 0 : x * x * einsteinFactor(x, 1)), Math.min(1 / t, 60));
}

/** S/3R of a Debye solid at t = T/θ. */
export function debyeS(t: number): number {
  if (!(t > 0)) return 0;
  const third = 3 * t ** 3 * simpson((x) => (x === 0 ? 0 : x ** 3 / Math.expm1(x)), Math.min(1 / t, 60));
  return (4 / 3) * third - Math.log(-Math.expm1(-1 / t));
}

/** S/3R of an Einstein solid with characteristic temperature θ. */
export function einsteinS(theta: number, T: number): number {
  if (!(T > 0)) return 0;
  const x = theta / T;
  return x > 60 ? 0 : x / Math.expm1(x) - Math.log(-Math.expm1(-x));
}

/**
 * One Debye and two Einstein terms, whose shares of the modes add up to one, so
 * that the vibrations never exceed 3R per mole of atoms. `stretch` adds the
 * small a·T² by which C_P of a warm solid lies above that.
 */
interface VibrationFit {
  atoms: number;
  debye: number;
  einstein: readonly [number, number];
  /** Shares of the Debye term and of the first Einstein term. */
  share: readonly [number, number];
  stretch: number;
}

/** Fitted to C_P and S of the NIST-JANAF tables S-002, O-037, O-038 and Cu-001; see `TABLES`. */
const FITS = {
  rhombic: { atoms: 1, debye: 144.7358, einstein: [499.5524, 887.7781], share: [0.4741343, 0.4584876], stretch: 11.92793e-6 },
  quartz: { atoms: 3, debye: 258.2056, einstein: [559.2952, 1328.262], share: [0.2250577, 0.3799394], stretch: 0 },
  glass: { atoms: 3, debye: 216.3793, einstein: [574.6217, 1454.675], share: [0.2135552, 0.4261583], stretch: 0 },
  copper: { atoms: 1, debye: 262.7707, einstein: [287.2208, 1491.963], share: [0.5838412, 0.4161588], stretch: 10.44623e-6 },
} as const satisfies Record<string, VibrationFit>;

/** Molar heat capacity of a fitted solid. */
function fitC({ atoms, debye, einstein: [a, b], share: [p, q], stretch }: VibrationFit, T: number): number {
  if (!(T > 0)) return 0;
  return atoms * THREE_R * (p * debyeC(T / debye) + q * einsteinFactor(a, T) + (1 - p - q) * einsteinFactor(b, T)) + stretch * T * T;
}

/** Entropy that heating from absolute zero has put into a fitted solid. */
function fitS({ atoms, debye, einstein: [a, b], share: [p, q], stretch }: VibrationFit, T: number): number {
  if (!(T > 0)) return 0;
  return atoms * THREE_R * (p * debyeS(T / debye) + q * einsteinS(a, T) + (1 - p - q) * einsteinS(b, T)) + (stretch * T * T) / 2;
}

/** Entropy silica glass keeps at absolute zero, NIST-JANAF table O-038. */
export const GLASS_LEFTOVER = 4.594;
/** Temperature at which the classical solid is given the entropy of copper, K. */
export const CLASSICAL_ANCHOR = 300;

/** Softer vibrations: the entropy monoclinic sulphur has above the rhombic form. */
const sulphurGap = (T: number) => (T > 0 ? fitC(FITS.rhombic, T) * (0.0316 + 3.65e-5 * T) : 0);

export type EntropyPairId = "sulphur" | "silica" | "classical";

export interface EntropyPair {
  id: EntropyPairId;
  tMax: number;
  /** Entropy of the reference state and of the other one, J/(mol·K). */
  first: (T: number) => number;
  second: (T: number) => number;
  /** Difference second − first in the limit of absolute zero; −Infinity for the classical solid. */
  floor: number;
  /** Tabulated points [T, S]. */
  firstPoints: readonly (readonly [number, number])[];
  secondPoints: readonly (readonly [number, number])[];
}

const copperS = (T: number) => fitS(FITS.copper, T);

export const ENTROPY_PAIRS: Readonly<Record<EntropyPairId, EntropyPair>> = {
  /** Rhombic and monoclinic sulphur, NIST-JANAF tables S-002 and S-003; they change into each other at 368.3 K. */
  sulphur: {
    id: "sulphur",
    tMax: 368.3,
    first: (T) => fitS(FITS.rhombic, T),
    second: (T) => fitS(FITS.rhombic, T) + sulphurGap(T),
    floor: 0,
    firstPoints: [[100, 12.522], [200, 23.637], [250, 28.179], [298.15, 32.056], [350, 35.789], [368.3, 37.015]],
    secondPoints: [[100, 12.964], [200, 24.421], [250, 29.066], [298.15, 33.028], [350, 36.849], [368.3, 38.103]],
  },
  /** Quartz and silica glass, NIST-JANAF tables O-037 and O-038. */
  silica: {
    id: "silica",
    tMax: 400,
    first: (T) => fitS(FITS.quartz, T),
    second: (T) => GLASS_LEFTOVER + fitS(FITS.glass, T),
    floor: GLASS_LEFTOVER,
    firstPoints: [[100, 9.694], [200, 26.087], [298.15, 41.463], [400, 55.874]],
    secondPoints: [[100, 15.983], [200, 32.602], [298.15, 47.928], [400, 62.156]],
  },
  /** Copper, NIST-JANAF table Cu-001, against a solid with C = 3R at every temperature. */
  classical: {
    id: "classical",
    tMax: 300,
    first: copperS,
    second: (T) => (T > 0 ? copperS(CLASSICAL_ANCHOR) + THREE_R * Math.log(T / CLASSICAL_ANCHOR) : -Infinity),
    floor: -Infinity,
    firstPoints: [[100, 10.034], [200, 23.73], [250, 28.915], [298.15, 33.164]],
    secondPoints: [],
  },
};

/**
 * Least work that takes a mole from T to absolute zero, J/mol, with the
 * surroundings at T: heat T·S must reach them, and only the enthalpy
 * H(T) − H(0) comes out of the sample.
 */
export const leastWorkToZero = (T: number, entropy: number, enthalpy: number) => T * entropy - enthalpy;

/** Temperature at which the electrons and the lattice of a metal have equal heat capacities, K. */
export function electronLatticeCrossover(gamma: number, debyeTemperature: number): number {
  return Math.sqrt((gamma * 5 * debyeTemperature ** 3) / (12 * Math.PI ** 4 * R_GAS));
}

// ---- The staircase ---------------------------------------------------------------

/** Where the staircase starts, K. */
export const STAIR_START = 0.1;
/** Entropy an imagined salt keeps at zero without a field, over R: the case the theorem forbids. */
export const FORBIDDEN_GAP = 0.4;

/** Entropy over R of the salt without a field; `gap` lifts its value at absolute zero. */
export const weakFieldEntropy = (T: number, gap = 0): number =>
  gap + (1 - gap / FULL_ENTROPY) * (T > 0 ? spinEntropy(0, T) : 0);
export const strongFieldEntropy = (T: number, field: number): number => (T > 0 ? spinEntropy(field, T) : 0);

/** Share of the temperature that one step leaves, for a real salt taken from `field` to no field. */
export const stepRatio = (field: number): number => effectiveField(0) / effectiveField(field);

export interface Stair {
  /** Temperature at which the field is raised, K. */
  from: number;
  /** Temperature after it has been lowered; 0 when the step reaches absolute zero. */
  to: number;
  /** Entropy before the field is raised and after, over R. */
  high: number;
  low: number;
}

/** Up to `steps` steps between the two curves, ending early if absolute zero is reached. */
export function staircase(field: number, steps: number, gap = 0): Stair[] {
  const out: Stair[] = [];
  let T = STAIR_START;
  for (let i = 0; i < steps && T > 0; i++) {
    const low = strongFieldEntropy(T, field);
    let to = 0;
    if (gap === 0) to = T * stepRatio(field);
    else if (low > gap) {
      let a = 0;
      let b = T;
      for (let k = 0; k < 60; k++) {
        const mid = (a + b) / 2;
        if (weakFieldEntropy(mid, gap) > low) b = mid;
        else a = mid;
      }
      to = b;
    }
    out.push({ from: T, to, high: weakFieldEntropy(T, gap), low });
    T = to;
  }
  return out;
}

/** Smallest whole number of real steps from the start to `target` kelvin or below. */
export const stepsDownTo = (target: number, field: number): number =>
  Math.ceil(Math.log(target / STAIR_START) / Math.log(stepRatio(field)) - 1e-9);

// ---- Proton arrangements ---------------------------------------------------------

/** Sheets that close on themselves at their edges, as [columns, rows]. */
export const ICE_SHEETS = [[3, 3], [4, 3], [4, 4], [5, 4], [5, 5], [6, 5], [6, 6]] as const;

/** Ways per molecule for an endless flat sheet: Lieb's exact result of 1967. */
export const FLAT_ICE_WAYS = (4 / 3) ** 1.5;

export interface ProtonSheet {
  columns: number;
  rows: number;
  /**
   * One entry for each bond: first the bonds across from sites 0, 1, 2, …, then
   * the bonds down from them. True when the proton is near the site it is listed under.
   */
  near: boolean[];
}

/** Protons near a site, in the order across, down, back, up, and the bonds they lie on. */
export function siteBonds({ columns, rows, near }: ProtonSheet, site: number): { bond: number; near: boolean }[] {
  const n = columns * rows;
  const row = Math.floor(site / columns);
  const column = site % columns;
  const back = row * columns + ((column + columns - 1) % columns);
  const up = ((row + rows - 1) % rows) * columns + column;
  return [
    { bond: site, near: near[site] },
    { bond: n + site, near: near[n + site] },
    { bond: back, near: !near[back] },
    { bond: n + up, near: !near[n + up] },
  ];
}

export const protonsNear = (sheet: ProtonSheet, site: number): number =>
  siteBonds(sheet, site).filter((b) => b.near).length;

/** Oxygens that have exactly two protons near. */
export function obeying(sheet: ProtonSheet): number {
  let count = 0;
  for (let s = 0; s < sheet.columns * sheet.rows; s++) if (protonsNear(sheet, s) === 2) count++;
  return count;
}

/** Every proton at a random end of its bond. */
export function thrownSheet(columns: number, rows: number, seed: number): ProtonSheet {
  const rng = createRng(3000 + seed);
  return { columns, rows, near: Array.from({ length: 2 * columns * rows }, () => rng() < 0.5) };
}

/** Moves the protons round one closed loop, which keeps two near every oxygen. */
function turnLoop(sheet: ProtonSheet, rng: Rng): ProtonSheet {
  const { columns, rows } = sheet;
  let site = Math.floor(rng() * columns * rows);
  const seen = new Map<number, number>();
  const path: number[] = [];
  while (!seen.has(site)) {
    seen.set(site, path.length);
    const bonds = siteBonds(sheet, site);
    const choices = [0, 1, 2, 3].filter((d) => bonds[d].near);
    const d = choices[Math.floor(rng() * choices.length)];
    path.push(bonds[d].bond);
    const row = Math.floor(site / columns);
    const column = site % columns;
    site = [
      row * columns + ((column + 1) % columns),
      ((row + 1) % rows) * columns + column,
      row * columns + ((column + columns - 1) % columns),
      ((row + rows - 1) % rows) * columns + column,
    ][d];
  }
  const near = [...sheet.near];
  for (const bond of path.slice(seen.get(site))) near[bond] = !near[bond];
  return { columns, rows, near };
}

/** An arrangement that obeys the ice rule, reached from the orderly one by turning loops. Seed 0 is the orderly one. */
export function allowedSheet(columns: number, rows: number, seed: number): ProtonSheet {
  let sheet: ProtonSheet = { columns, rows, near: Array<boolean>(2 * columns * rows).fill(true) };
  const rng = createRng(1935 + seed);
  if (seed > 0) for (let i = 0; i < 3 * columns * rows; i++) sheet = turnLoop(sheet, rng);
  return sheet;
}

/** The sheet with one proton moved to the other end of its bond. */
export const movedProton = (sheet: ProtonSheet, bond: number): ProtonSheet => ({
  ...sheet,
  near: sheet.near.map((v, i) => (i === bond ? !v : v)),
});

export interface SheetCount {
  molecules: number;
  /** Placements without a rule, 4 for each molecule. */
  free: number;
  /** Placements that obey the rule, counted exactly. */
  allowed: number;
  /** Pauling's estimate of them. */
  pauling: number;
  /** The exact number as ways per molecule. */
  ways: number;
}

let counts: SheetCount[] | undefined;
/** The counts for all of `ICE_SHEETS`; worked out once. */
export const sheetCounts = (): SheetCount[] =>
  (counts ??= ICE_SHEETS.map(([columns, rows]) => {
    const molecules = columns * rows;
    const allowed = exactWays(columns, rows);
    return { molecules, free: 4 ** molecules, allowed, pauling: 1.5 ** molecules, ways: allowed ** (1 / molecules) };
  }));

/** Entropy per mole of molecules that each have `ways` ways, J/(mol·K). */
export const entropyOfWays = (ways: number): number => R_GAS * Math.log(ways);
