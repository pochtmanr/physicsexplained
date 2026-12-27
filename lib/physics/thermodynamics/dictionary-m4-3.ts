/**
 * Maths of the dictionary figures of wave 4, term set 3: how many arrangements
 * an entropy stands for, what the Boltzmann constant converts and how it was
 * measured, the entropy ice keeps at absolute zero, and the jump in the entropy
 * of mixing.
 *
 * Temperatures in kelvin, energies in joules, entropies in J/K or J/(mol·K).
 */

import { BOLTZMANN_CONSTANT, ELECTRON_VOLT, SPEED_OF_LIGHT, YEAR_S } from "@/lib/physics/constants";
import { R_GAS } from "./entropy";
import { N_A } from "./ideal-gas";
import { sackurTetrode } from "./partition-function";
import { createRng, type Rng } from "./random";

// ---- Boltzmann entropy formula -----------------------------------------------

/** ln n!, by direct summation: meant for thousands, not for moles. */
export function lnFactorial(n: number): number {
  let sum = 0;
  for (let i = 2; i <= n; i++) sum += Math.log(i);
  return sum;
}

const ARGON_MASS = 39.948e-3 / N_A;
const ARGON_T = 298.15;

/**
 * Things whose entropy, or gain of entropy, goes with a number of arrangements:
 * the entropy in J/K. The first five are counts; the last three are heats or
 * volumes, and the count follows from them.
 */
export const COUNT_EXAMPLES = [
  { id: "coin", entropy: BOLTZMANN_CONSTANT * Math.LN2 },
  // Boltzmann, 1877: seven molecules that share seven portions of energy.
  { id: "seven", entropy: BOLTZMANN_CONSTANT * Math.log(1716) },
  { id: "cards", entropy: BOLTZMANN_CONSTANT * lnFactorial(52) },
  { id: "books", entropy: BOLTZMANN_CONSTANT * lnFactorial(1000) },
  // One gigabyte is 8 × 10⁹ bits, each of them 0 or 1.
  { id: "memory", entropy: BOLTZMANN_CONSTANT * 8e9 * Math.LN2 },
  { id: "doubling", entropy: R_GAS * Math.LN2 },
  // 30 g of ice, 335 J/g as in the entropy article: 10,050 J at 273.15 K.
  { id: "iceCube", entropy: 10050 / 273.15 },
  { id: "argon", entropy: sackurTetrode(ARGON_T, ARGON_MASS, (N_A * BOLTZMANN_CONSTANT * ARGON_T) / 1e5, N_A) },
] as const;

/** log₁₀ Ω for an entropy k_B ln Ω: how many digits the number of arrangements has, less one. */
export const countDigits = (entropy: number) => entropy / (BOLTZMANN_CONSTANT * Math.LN10);

/** Length of the number of arrangements written out in full, m, at two millimetres a digit. */
export const writtenLength = (entropy: number) => 0.002 * (Math.floor(countDigits(entropy)) + 1);
export const LIGHT_YEAR = SPEED_OF_LIGHT * YEAR_S;

// ---- Boltzmann constant: energy against temperature ---------------------------

/** k_B·T in joules. */
export const thermalEnergy = (T: number) => BOLTZMANN_CONSTANT * T;
export const toElectronvolts = (energy: number) => energy / ELECTRON_VOLT;
/** The temperature at which k_B·T equals this energy, K. */
export const temperatureOfEnergy = (energy: number) => energy / BOLTZMANN_CONSTANT;

/**
 * Energies that it takes to do something to one particle, J.
 * helium: 0.0829 kJ/mol leaves the liquid at 4.2 K; water: 40.65 kJ/mol at 100 °C;
 * light: a photon of 550 nm; hydrogen: 13.6 eV tears the electron off;
 * deuteron: 2.224 MeV splits it into proton and neutron.
 */
export const ENERGY_MARKS = [
  { id: "helium", energy: 82.9 / N_A },
  { id: "water", energy: 40650 / N_A },
  { id: "light", energy: 2.254 * ELECTRON_VOLT },
  { id: "hydrogen", energy: 13.598 * ELECTRON_VOLT },
  { id: "deuteron", energy: 2.224e6 * ELECTRON_VOLT },
] as const;

// ---- Boltzmann constant: a century of measuring --------------------------------

export interface KMeasurement {
  year: number;
  id: string;
  /** Value in 10⁻²³ J/K. */
  value: number;
  /** Relative standard uncertainty stated with it; null where none is used here. */
  stated: number | null;
}

/** k from a number of molecules in a mole, with today's gas constant, in 10⁻²³ J/K. */
export const kFromAvogadro = (n: number) => (R_GAS / n) * 1e23;

/**
 * Planck 1901; Perrin 1909 (N = 70.5 × 10²²) and Millikan 1917 (N = 6.062 ± 0.012 × 10²³)
 * turned into k; then the values recommended by CODATA.
 */
export const K_HISTORY: readonly KMeasurement[] = [
  { year: 1901, id: "planck", value: 1.346, stated: null },
  { year: 1909, id: "perrin", value: kFromAvogadro(70.5e22), stated: null },
  { year: 1917, id: "millikan", value: kFromAvogadro(6.062e23), stated: 0.012 / 6.062 },
  { year: 1973, id: "codata", value: 1.380662, stated: 0.000044 / 1.380662 },
  { year: 1986, id: "codata", value: 1.380658, stated: 0.000012 / 1.380658 },
  { year: 1998, id: "codata", value: 1.3806503, stated: 0.0000024 / 1.3806503 },
  { year: 2006, id: "codata", value: 1.3806504, stated: 0.0000024 / 1.3806504 },
  { year: 2010, id: "codata", value: 1.3806488, stated: 0.0000013 / 1.3806488 },
  { year: 2014, id: "codata", value: 1.38064852, stated: 0.00000079 / 1.38064852 },
  { year: 2017, id: "codata", value: 1.38064903, stated: 0.00000051 / 1.38064903 },
];

/** Relative distance of a value in 10⁻²³ J/K from today's exact one, with its sign. */
export const kDeviation = (value: number) => value / (BOLTZMANN_CONSTANT * 1e23) - 1;

// ---- Residual entropy: ice against temperature ---------------------------------

type Complex = readonly [number, number];
const mul = (a: Complex, b: Complex): Complex => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const div = (a: Complex, b: Complex): Complex => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};
const ln = (a: Complex): Complex => [Math.log(Math.hypot(a[0], a[1])), Math.atan2(a[1], a[0])];

/**
 * IAPWS R10-06(2009), equation of state of ordinary ice, Table 2, at normal
 * pressure, where the terms r21 and r22 drop out. `s0` is the "absolute" value.
 */
const ICE = {
  Tt: 273.16,
  s0: 189.13,
  terms: [
    { t: [0.0368017112855051, 0.0510878114959572] as Complex, r: [44.7050716285388, 65.6876847463481] as Complex },
    { t: [0.337315741065416, 0.335449415919309] as Complex, r: [-72.597457432922, -78.100842711287] as Complex },
  ],
} as const;
/** Molar mass of water, kg/mol. */
const WATER_MOLAR = 18.015268e-3;

/** Melting point of ice at normal pressure, K. */
export const ICE_MELTS = 273.15;

/** Entropy that heating from absolute zero to T has put into ice, J/(kg·K). */
export function iceHeatedEntropySpecific(T: number): number {
  const tau = T / ICE.Tt;
  let sum = 0;
  for (const { t, r } of ICE.terms) {
    const up = ln([t[0] + tau, t[1]]);
    const down = ln([t[0] - tau, t[1]]);
    const shift = div([2 * tau, 0], t);
    sum -= mul(r, [up[0] - down[0] - shift[0], up[1] - down[1] - shift[1]])[0];
  }
  return sum;
}

/** The same per mole, J/(mol·K): what a calorimeter finds. */
export const iceHeatedEntropy = (T: number) => iceHeatedEntropySpecific(T) * WATER_MOLAR;

/** Entropy ice has left at absolute zero, J/(mol·K): Nagle's count, as used by IAPWS. */
export const ICE_LEFTOVER = ICE.s0 * WATER_MOLAR;

/** Entropy of ice with what it kept at zero, J/(mol·K). */
export const iceWholeEntropy = (T: number) => iceHeatedEntropy(T) + ICE_LEFTOVER;

/** Ways per molecule that stand for a residual entropy per mole. */
export const waysPerMolecule = (residual: number) => Math.exp(residual / R_GAS);

// ---- Residual entropy: the ice rule on a flat sheet ------------------------------

export const SHEET = { columns: 6, rows: 4 } as const;
const SITES = SHEET.columns * SHEET.rows;

/**
 * A sheet of oxygens, each joined to four neighbours, that closes on itself at
 * its edges. Every bond holds one proton, near one of its two ends.
 * `across[i]` and `down[i]` belong to the bonds that leave site i; true means
 * that the proton is near site i.
 */
export interface IceSheet {
  across: boolean[];
  down: boolean[];
  /** Bonds changed by the last step: "a3" is the bond across from site 3. */
  changed: string[];
}

export const siteAt = (row: number, column: number) =>
  ((row + SHEET.rows) % SHEET.rows) * SHEET.columns + ((column + SHEET.columns) % SHEET.columns);

/** Protons near a site, in the order across, down, back, up. */
export function nearProtons(sheet: IceSheet, site: number): [boolean, boolean, boolean, boolean] {
  const row = Math.floor(site / SHEET.columns);
  const column = site % SHEET.columns;
  return [sheet.across[site], sheet.down[site], !sheet.across[siteAt(row, column - 1)], !sheet.down[siteAt(row - 1, column)]];
}

export const nearCount = (sheet: IceSheet, site: number) => nearProtons(sheet, site).filter(Boolean).length;

/** Moves protons round one closed loop of bonds, which keeps two near every oxygen. */
function turnLoop(sheet: IceSheet, rng: Rng): IceSheet {
  const across = [...sheet.across];
  const down = [...sheet.down];
  let site = Math.floor(rng() * SITES);
  const seen = new Map<number, number>();
  const path: string[] = [];
  while (!seen.has(site)) {
    seen.set(site, path.length);
    const near = nearProtons(sheet, site);
    const choices = [0, 1, 2, 3].filter((d) => near[d]);
    const d = choices[Math.floor(rng() * choices.length)];
    const row = Math.floor(site / SHEET.columns);
    const column = site % SHEET.columns;
    const next = [siteAt(row, column + 1), siteAt(row + 1, column), siteAt(row, column - 1), siteAt(row - 1, column)][d];
    path.push(d === 0 ? `a${site}` : d === 1 ? `d${site}` : d === 2 ? `a${next}` : `d${next}`);
    site = next;
  }
  const loop = path.slice(seen.get(site));
  for (const bond of loop) {
    const i = Number(bond.slice(1));
    if (bond[0] === "a") across[i] = !across[i];
    else down[i] = !down[i];
  }
  return { across, down, changed: loop };
}

const ordered = (): IceSheet => ({ across: Array(SITES).fill(true), down: Array(SITES).fill(true), changed: [] });

/** The sheet after some loops have been turned, the same every time; step 0 is the orderly start. */
export function ruledSheet(step: number): IceSheet {
  const rng = createRng(1935);
  let sheet = ordered();
  for (let i = 0; i < step; i++) sheet = turnLoop(sheet, rng);
  return sheet;
}

/** Every proton at a random end of its bond, with no regard to the rule. */
export function randomSheet(step: number): IceSheet {
  const rng = createRng(4000 + step);
  return {
    across: Array.from({ length: SITES }, () => rng() < 0.5),
    down: Array.from({ length: SITES }, () => rng() < 0.5),
    changed: [],
  };
}

/** The sixteen ways to place four protons round one oxygen, the six allowed ones first. */
export const PATTERNS: readonly (readonly [boolean, boolean, boolean, boolean])[] = Array.from({ length: 16 }, (_, i) =>
  [0, 1, 2, 3].map((b) => ((i >> b) & 1) === 1) as unknown as [boolean, boolean, boolean, boolean],
).sort((a, b) => Math.abs(a.filter(Boolean).length - 2) - Math.abs(b.filter(Boolean).length - 2));

/** How many oxygens of the sheet have each of the patterns. */
export function patternCounts(sheet: IceSheet): number[] {
  const counts = Array<number>(16).fill(0);
  for (let s = 0; s < SITES; s++) {
    const near = nearProtons(sheet, s);
    counts[PATTERNS.findIndex((p) => p.every((v, i) => v === near[i]))]++;
  }
  return counts;
}

/** Pauling's estimate for n molecules: four ways each, of which six in sixteen survive. */
export const paulingWays = (n: number) => (4 * (6 / 16)) ** n;

/** The exact number of arrangements that keep the rule, for a closed sheet of this size. */
export function exactWays(columns: number, rows: number): number {
  const size = 1 << columns;
  const bit = (m: number, i: number) => (m >> i) & 1;
  // step[above][below]: ways to fill one row of bonds between two rows of upright bonds.
  const step = Array.from({ length: size }, () => new Float64Array(size));
  for (let above = 0; above < size; above++) {
    for (let below = 0; below < size; below++) {
      for (let row = 0; row < size; row++) {
        let ok = true;
        for (let c = 0; c < columns && ok; c++) {
          ok = bit(row, c) + bit(below, c) + (1 - bit(row, (c + columns - 1) % columns)) + (1 - bit(above, c)) === 2;
        }
        if (ok) step[above][below]++;
      }
    }
  }
  let ways = 0;
  for (let first = 0; first < size; first++) {
    let state = new Float64Array(size);
    state[first] = 1;
    for (let r = 0; r < rows; r++) {
      const next = new Float64Array(size);
      for (let a = 0; a < size; a++) if (state[a] > 0) for (let b = 0; b < size; b++) next[b] += state[a] * step[a][b];
      state = next;
    }
    ways += state[first];
  }
  return ways;
}

// ---- Gibbs paradox ----------------------------------------------------------------

/** Energy between the two lowest kinds of cold hydrogen molecule, para and ortho: k_B × 170.5 K. */
const ORTHO_PARA_ENERGY = BOLTZMANN_CONSTANT * 170.5;
const H2_REST_ENERGY = 2 * 1.00782503 * 931.49410372e6 * ELECTRON_VOLT;

/** Pairs of gases, from no difference to a large one. Masses of one molecule in atomic mass units. */
export const GAS_PAIRS = [
  { id: "same", a: "N₂", b: "N₂", light: 28.0061, difference: 0 },
  { id: "hydrogen", a: "p-H₂", b: "o-H₂", light: 2.01565, difference: ORTHO_PARA_ENERGY / H2_REST_ENERGY },
  { id: "monoxide", a: "CO", b: "N₂", light: 27.9949, difference: 28.0061 / 27.9949 - 1 },
  { id: "uranium", a: "²³⁵UF₆", b: "²³⁸UF₆", light: 349.0343, difference: 352.0412 / 349.0343 - 1 },
  { id: "air", a: "N₂", b: "O₂", light: 28.0061, difference: 31.9898 / 28.0061 - 1 },
  { id: "deuterium", a: "H₂", b: "D₂", light: 2.01565, difference: 4.0282 / 2.01565 - 1 },
  { id: "noble", a: "He", b: "Ar", light: 4.0026, difference: 39.9624 / 4.0026 - 1 },
] as const;

/** Entropy gained when one mole of each of two gases mixes, J/K: all or nothing. */
export const gasMixingGain = (difference: number) => (difference === 0 ? 0 : 2 * R_GAS * Math.LN2);

/** How much faster, on average, the lighter molecules fly at one temperature: √(m₂/m₁) − 1. */
export const speedLead = (difference: number) => difference / (Math.sqrt(1 + difference) + 1);

/**
 * One mole each of two gases of the same atom, with spin ½ along two directions
 * `angle` radians apart. The overlap of the two states is cos(angle/2); the
 * mixture is that of two separable gases in the shares (1 ± overlap)/2
 * (von Neumann 1927). Entropy gained, J/K.
 */
export function spinMixingGain(angle: number): number {
  const overlap = Math.abs(Math.cos(angle / 2));
  return 2 * R_GAS * [(1 + overlap) / 2, (1 - overlap) / 2].reduce((s, p) => (p > 1e-15 ? s + p * Math.log(1 / p) : s), 0);
}
