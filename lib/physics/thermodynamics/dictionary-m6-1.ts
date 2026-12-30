/**
 * Figures of the dictionary articles of wave 6, term set 1: partition function,
 * canonical and grand canonical ensemble, thermal de Broglie wavelength and
 * chemical potential. Pure, SI unless said. Mirrored on iOS.
 */
import { ATOMIC_MASS_UNIT, ELECTRON_MASS, ELECTRON_VOLT } from "@/lib/physics/constants";
import { K_B } from "./distributions";
import { ARGON_ATOM_MASS, thermalEnergyMeV } from "./partition-figures";
import { thermalWavelength } from "./partition-function";
import { GASES, METALS } from "./quantum-gases";
import { createRng } from "./random";

// ── StateProductScene: Z of two independent parts ──────────────────────────

/** Part A has two states, part B four evenly spaced ones; energies in meV. */
export const PRODUCT_STATES = { a: 2, b: 4 } as const;

export interface StateProduct {
  /** Boltzmann factors of the states of each part. */
  a: number[];
  b: number[];
  zA: number;
  zB: number;
  /** One term for every pair of states, exp(−(E_a + E_b)/k_BT), added up. */
  pairs: number;
}

export function stateProduct(gapA: number, gapB: number, temperature: number): StateProduct {
  const kT = thermalEnergyMeV(temperature);
  const energiesA = Array.from({ length: PRODUCT_STATES.a }, (_, i) => i * gapA);
  const energiesB = Array.from({ length: PRODUCT_STATES.b }, (_, i) => i * gapB);
  const a = energiesA.map((e) => Math.exp(-e / kT));
  const b = energiesB.map((e) => Math.exp(-e / kT));
  const add = (v: number[]) => v.reduce((s, x) => s + x, 0);
  const pairs = add(energiesA.flatMap((ea) => energiesB.map((eb) => Math.exp(-(ea + eb) / kT))));
  return { a, b, zA: add(a), zB: add(b), pairs };
}

// ── BathContactScene: three oscillators in contact with a bath ─────────────

/**
 * Every oscillator, of the system and of the bath, has one quantum on average.
 * For an endless bath that means k_BT = ε/ln 2 = 1.44 ε.
 */
export const BATH = { system: 3, samples: 1500, duration: 25, top: 14 } as const;
export const BATH_SIZES = [3, 30, 300] as const;
export type BathSize = (typeof BATH_SIZES)[number];

/** ln of the binomial coefficient, by adding logarithms. */
function lnChoose(n: number, k: number): number {
  let out = 0;
  for (let i = 1; i <= k; i++) out += Math.log((n - k + i) / i);
  return out;
}

/** Ways to share q quanta among m oscillators, as a logarithm. */
const lnWays = (m: number, q: number) => lnChoose(q + m - 1, q);

/** Exact chance that the system holds q quanta when the bath is finite. */
export function finiteBathShare(bath: number, q: number): number {
  const total = bath + BATH.system;
  if (q > total) return 0;
  return Math.exp(lnWays(BATH.system, q) + lnWays(bath, total - q) - lnWays(bath + BATH.system, total));
}

/** The canonical share: ways of the system times the Boltzmann factor 2^(−q), over Z = 8. */
export function canonicalShare(q: number): number {
  return Math.exp(lnWays(BATH.system, q)) * 0.5 ** q * 0.5 ** BATH.system;
}

/** Spread of the system's energy, in quanta, for a finite bath. */
export function finiteBathSpread(bath: number): number {
  let variance = 0;
  for (let q = 0; q <= bath + BATH.system; q++) variance += finiteBathShare(bath, q) * (q - BATH.system) ** 2;
  return Math.sqrt(variance);
}

/**
 * Energy of the system at every sample. A quantum hops between two oscillators
 * picked at random, which makes every state of the whole equally likely.
 */
export function bathRun(bath: BathSize): Uint8Array {
  const rng = createRng(6101 + bath);
  const n = bath + BATH.system;
  const quanta = new Array<number>(n).fill(0);
  const hop = (from: number, to: number) => {
    if (from === to || quanta[from] === 0) return;
    quanta[from]--;
    quanta[to]++;
  };
  const any = () => Math.floor(rng() * n);
  for (let i = 0; i < n; i++) quanta[any()]++;
  for (let i = 0; i < 60 * n; i++) hop(any(), any());
  const out = new Uint8Array(BATH.samples + 1);
  for (let s = 0; s <= BATH.samples; s++) {
    out[s] = quanta[0] + quanta[1] + quanta[2];
    for (let i = 0; i < 12; i++) {
      const own = Math.floor(rng() * BATH.system);
      const other = any();
      if (rng() < 0.5) hop(own, other);
      else hop(other, own);
      for (let j = 0; j < 3; j++) hop(any(), any());
    }
  }
  return out;
}

/** Share of the samples up to `last` at each energy, their mean and spread. */
export function bathTally(run: Uint8Array, last: number): { shares: number[]; mean: number; spread: number } {
  const shares = new Array<number>(BATH.top + 1).fill(0);
  let sum = 0;
  let squares = 0;
  for (let s = 0; s <= last; s++) {
    if (run[s] <= BATH.top) shares[run[s]]++;
    sum += run[s];
    squares += run[s] ** 2;
  }
  const count = last + 1;
  const mean = sum / count;
  return { shares: shares.map((c) => c / count), mean, spread: Math.sqrt(Math.max(0, squares / count - mean * mean)) };
}

// ── EnergyPeakScene: an ideal gas of N atoms at a fixed temperature ─────────

export const PEAK_ATOMS = [1, 2, 5, 10, 30, 100, 300] as const;
/** End of the energy axis, meV per atom. */
export const PEAK_AXIS = 160;

/**
 * At an energy of `perAtom` meV per atom: the number of states relative to the
 * number at the end of the axis, the Boltzmann factor, and their product, the
 * probability, relative to its highest value. All as heights from 0 to 1.
 */
export function energyPeak(atoms: number, temperature: number, perAtom: number) {
  const kT = thermalEnergyMeV(temperature);
  const power = 1.5 * atoms - 1;
  const top = (power * kT) / atoms;
  const x = Math.max(perAtom, 1e-9);
  return {
    states: (x / PEAK_AXIS) ** power,
    factor: Math.exp((-atoms * x) / kT),
    probability: Math.exp(power * Math.log(x / top) - (atoms * (x - top)) / kT),
  };
}

/** Mean energy per atom, 3/2 k_BT, meV. */
export const meanPerAtom = (temperature: number) => 1.5 * thermalEnergyMeV(temperature);
/** Most probable energy per atom, meV. */
export const likeliestPerAtom = (atoms: number, temperature: number) => (1.5 - 1 / atoms) * thermalEnergyMeV(temperature);
/** Spread of the energy divided by its mean, √(2/3N). */
export const relativeEnergySpread = (atoms: number) => Math.sqrt(2 / (3 * atoms));

// ── OpenWindowScene: the molecules inside an imagined window of a gas ───────

export const WINDOW = { samples: 1200, duration: 30, max: 400 } as const;

interface Flier {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

/**
 * Molecules that fly straight and bounce off the walls of a box 1 × 1; speeds in
 * boxes per second. The default seed was picked from forty as a run typical of them all.
 */
export function windowFliers(count: number, seed = 6207): Flier[] {
  const rng = createRng(seed);
  return Array.from({ length: count }, () => {
    const angle = 2 * Math.PI * rng();
    // Speeds of a two-dimensional gas.
    const speed = 0.2 * Math.sqrt(-2 * Math.log(1 - rng()));
    return { x: rng(), y: rng(), vx: speed * Math.cos(angle), vy: speed * Math.sin(angle) };
  });
}

/** A straight path folded back at 0 and 1. */
const fold = (v: number) => {
  const m = ((v % 2) + 2) % 2;
  return m > 1 ? 2 - m : m;
};
export const flierAt = (f: Flier, time: number) => ({ x: fold(f.x + f.vx * time), y: fold(f.y + f.vy * time) });

/** Side of the square window in the middle of the box, for a share of the area. */
export const windowSide = (share: number) => Math.sqrt(share);
export const inWindow = (p: { x: number; y: number }, share: number) => {
  const half = windowSide(share) / 2;
  return Math.abs(p.x - 0.5) <= half && Math.abs(p.y - 0.5) <= half;
};

/** Number inside the window at every sample. */
export function windowRun(fliers: readonly Flier[], share: number): Uint16Array {
  const out = new Uint16Array(WINDOW.samples + 1);
  for (let s = 0; s <= WINDOW.samples; s++) {
    const time = (s / WINDOW.samples) * WINDOW.duration;
    let n = 0;
    for (const f of fliers) if (inWindow(flierAt(f, time), share)) n++;
    out[s] = n;
  }
  return out;
}

export function countStats(run: Uint16Array, last: number): { mean: number; spread: number } {
  let sum = 0;
  let squares = 0;
  for (let s = 0; s <= last; s++) {
    sum += run[s];
    squares += run[s] ** 2;
  }
  const mean = sum / (last + 1);
  return { mean, spread: Math.sqrt(Math.max(0, squares / (last + 1) - mean * mean)) };
}

/** Chance of finding n molecules when the mean is m and the surroundings are endless. */
export function poisson(n: number, m: number): number {
  let ln = -m + n * Math.log(m);
  for (let i = 2; i <= n; i++) ln -= Math.log(i);
  return Math.exp(ln);
}

// ── OxygenSiteScene: one binding site and a gas ─────────────────────────────

/** Half-filling pressure of the myoglobin of hoofed land animals, mmHg (mean of the species measured). */
export const MYOGLOBIN_HALF = 3.7;

/** The two terms of the grand sum, 1 and P/P½, the mean number bound and its spread. */
export function oxygenSite(pressure: number, half: number) {
  const full = pressure / half;
  const sum = 1 + full;
  const bound = full / sum;
  return { full, sum, bound, spread: Math.sqrt(bound * (1 - bound)) };
}

// ── WaveOverlapScene: thermal wavelength against the distance between atoms ─

export const OVERLAP_GASES = {
  argon: { n: 1e5 / (K_B * 298.15), T: 298.15, m: ARGON_ATOM_MASS },
  helium: GASES.helium,
  copper: { n: METALS.copper.n, T: 300, m: ELECTRON_MASS },
  rubidium: GASES.rubidium,
} as const;
export type OverlapGas = keyof typeof OVERLAP_GASES;

export function waveOverlap(gas: OverlapGas, temperature: number) {
  const { n, m } = OVERLAP_GASES[gas];
  const wavelength = thermalWavelength(temperature, m);
  const spacing = n ** (-1 / 3);
  return { wavelength, spacing, ratio: wavelength / spacing, crowding: n * wavelength ** 3 };
}

// ── WavelengthRangeScene ────────────────────────────────────────────────────

export const PARTICLES = {
  electron: ELECTRON_MASS,
  hydrogen: 2.016 * ATOMIC_MASS_UNIT,
  helium: 4.0026 * ATOMIC_MASS_UNIT,
  argon: ARGON_ATOM_MASS,
  rubidium: 86.909 * ATOMIC_MASS_UNIT,
} as const;
export type ParticleName = keyof typeof PARTICLES;

/** The de Broglie wavelength h/(m·v_rms) at the rms speed: √(2π/3) = 1.447 times the thermal one. */
export const wavelengthAtRmsSpeed = (temperature: number, mass: number) =>
  Math.sqrt((2 * Math.PI) / 3) * thermalWavelength(temperature, mass);

// ── MatterFlowScene: two vessels, one of them uphill ────────────────────────

export const FLOW = { particles: 400, samples: 600, duration: 20, rate: 0.35 } as const;

/**
 * For every sample, which particles are in vessel B. Vessel A has volume 1, B
 * has `volume`; a particle in B has `step` k_BT more energy. The two rates keep
 * detailed balance, so the run settles at N_B/N_A = volume · e^(−step).
 */
export function flowRun(volume: number, step: number): { inB: Uint8Array[]; count: Uint16Array } {
  const rng = createRng(6303);
  const dt = FLOW.duration / FLOW.samples;
  const up = FLOW.rate * Math.exp(-step) * dt;
  const down = (FLOW.rate / volume) * dt;
  const inB: Uint8Array[] = [new Uint8Array(FLOW.particles)];
  const count = new Uint16Array(FLOW.samples + 1);
  for (let s = 1; s <= FLOW.samples; s++) {
    const row = inB[s - 1].slice();
    for (let i = 0; i < row.length; i++) {
      if (rng() < (row[i] ? down : up)) row[i] = row[i] ? 0 : 1;
      count[s] += row[i];
    }
    inB.push(row);
  }
  return { inB, count };
}

/**
 * Chemical potentials of the ideal gas in the two vessels, in units of k_BT and
 * counted from the starting value in A. An empty vessel gives −∞.
 */
export function flowPotentials(inB: number, volume: number, step: number): { a: number; b: number } {
  return {
    a: Math.log((FLOW.particles - inB) / FLOW.particles),
    b: Math.log(inB / volume / FLOW.particles) + step,
  };
}

/** Number in B once the two potentials are equal. */
export const flowEnd = (volume: number, step: number) =>
  (FLOW.particles * volume * Math.exp(-step)) / (1 + volume * Math.exp(-step));

// ── GasPotentialScene ───────────────────────────────────────────────────────

export const POTENTIAL_GASES = {
  helium: PARTICLES.helium,
  argon: ARGON_ATOM_MASS,
  xenon: 131.29 * ATOMIC_MASS_UNIT,
} as const;
export type PotentialGas = keyof typeof POTENTIAL_GASES;

/** Chemical potential of an ideal gas of atoms, k_BT ln(nλ³), in eV, with nλ³; pressure in bar. */
export function gasPotential(gas: PotentialGas, temperature: number, bar: number): { mu: number; crowding: number } {
  const kT = K_B * temperature;
  const crowding = ((bar * 1e5) / kT) * thermalWavelength(temperature, POTENTIAL_GASES[gas]) ** 3;
  return { mu: (kT * Math.log(crowding)) / ELECTRON_VOLT, crowding };
}
