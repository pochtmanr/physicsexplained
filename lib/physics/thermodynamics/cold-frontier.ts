/**
 * FIG.29 THE APPROACH TO ABSOLUTE ZERO: the record of cold in three kinds of
 * thing, the inversion of the Joule–Thomson effect, and Doppler cooling.
 * The run of magnetic cooling uses the salt of magnetic-cooling.ts. SI units, temperatures in kelvin.
 */
import {
  ATOMIC_MASS_UNIT,
  BOLTZMANN_CONSTANT,
  H_BAR,
  PLANCK_CONSTANT,
} from "@/lib/physics/constants";
import { inversionTemperature, jouleThomsonCoefficient, jtGasByFormula, type JTGas } from "./cooling";
import { BATH, CHROME_ALUM, isolatedTemperature, levelShares, spinEntropy } from "./magnetic-cooling";

// ── The way down, 1877 to 2026 ───────────────────────────────────────────

/** What the temperature is the temperature of. */
export type ColdKind = "matter" | "spins" | "gas";

export interface ColdStep {
  /** Key of its texts in the scene's strings. */
  key: string;
  year: number;
  kelvin: number;
  /** The value as printed. */
  value: string;
  kind: ColdKind;
}

/**
 * Landmarks, in order of year; a selection and not every record. "matter" is
 * a solid or a liquid as a whole, "spins" the nuclear spins of a metal whose
 * electrons are far warmer, "gas" a cloud of trapped atoms.
 * Sources: Physics Today 61(3), 36 (2008); LT9, p. 1253 (1965); N. Kurti, Physics
 * Today 11(3), 19 (1958) (copper); Leiden Comm. 159 as cited in KNAW Proc. (1932); Platinum Metals Review 40 (1996), p. 116, on Bayreuth (platinum); Aalto University
 * (rhodium); Nobel press releases 1997 and 2001; MIT News 2003; the article
 * on absolute zero for 2021 and 2026.
 */
export const COLD_STEPS: readonly ColdStep[] = [
  { key: "oxygen", year: 1877, kelvin: 90.2, value: "90 K", kind: "matter" },
  { key: "hydrogen", year: 1898, kelvin: 20.4, value: "20 K", kind: "matter" },
  { key: "helium", year: 1908, kelvin: 1.7, value: "1.7 K", kind: "matter" },
  { key: "pumped", year: 1922, kelvin: 0.82, value: "0.82 K", kind: "matter" },
  { key: "salt", year: 1933, kelvin: 0.25, value: "0.25 K", kind: "matter" },
  { key: "copper", year: 1956, kelvin: 20e-6, value: "20 µK", kind: "spins" },
  { key: "dilution", year: 1965, kelvin: 0.22, value: "0.22 K", kind: "matter" },
  { key: "molasses", year: 1985, kelvin: 240e-6, value: "240 µK", kind: "gas" },
  { key: "condensate", year: 1995, kelvin: 170e-9, value: "170 nK", kind: "gas" },
  { key: "platinum", year: 1996, kelvin: 2e-6, value: "2 µK", kind: "matter" },
  { key: "rhodium", year: 1999, kelvin: 100e-12, value: "100 pK", kind: "spins" },
  { key: "sodium", year: 2003, kelvin: 450e-12, value: "450 pK", kind: "gas" },
  { key: "dropTower", year: 2021, kelvin: 38e-12, value: "38 pK", kind: "gas" },
  { key: "spaceStation", year: 2026, kelvin: 9.7e-12, value: "9.7 pK", kind: "gas" },
];

/** The cosmic microwave background, K. */
export const COSMIC_BACKGROUND = 2.725;

/** Factors of ten between two temperatures. */
export function decadesBetween(warm: number, cold: number): number {
  return Math.log10(warm / cold);
}

/** The steps of one kind that were colder than all earlier ones of that kind. */
export function coldestSoFar(kind: ColdKind): ColdStep[] {
  let best = Infinity;
  return COLD_STEPS.filter((s) => {
    if (s.kind !== kind || s.kelvin >= best) return false;
    best = s.kelvin;
    return true;
  });
}

// ── Joule–Thomson inversion ──────────────────────────────────────────────

export type ThrottleGas = "N₂" | "H₂" | "He";
export const THROTTLE_GASES: readonly ThrottleGas[] = ["N₂", "H₂", "He"];

/** Highest temperature at which throttling cools, measured, K. Oxford Physics, A1 handout 13 (2013). */
export const MEASURED_INVERSION: Record<ThrottleGas, number> = { "N₂": 607, "H₂": 204, He: 43 };

export const throttleGas = (gas: ThrottleGas): JTGas => jtGasByFormula(gas);

export interface ThrottleState {
  /** Change of temperature for one bar of pressure drop, K, from the van der Waals formula. */
  changePerBar: number;
  vdwInversion: number;
  measuredInversion: number;
  /** What the formula says, and what the measured inversion temperature says. */
  modelCools: boolean;
  cools: boolean;
}

/** One small step of throttling at temperature `kelvin`. A drop in pressure of 1 bar. */
export function throttleState(gas: ThrottleGas, kelvin: number): ThrottleState {
  const g = throttleGas(gas);
  const changePerBar = -jouleThomsonCoefficient(kelvin, g) * 1e5;
  return {
    changePerBar,
    vdwInversion: inversionTemperature(g),
    measuredInversion: MEASURED_INVERSION[gas],
    modelCools: changePerBar < 0,
    cools: kelvin < MEASURED_INVERSION[gas],
  };
}

// ── Doppler cooling: one atom between two beams ──────────────────────────

/** Rubidium-87, the D2 line. D. A. Steck, "Rubidium 87 D Line Data". */
export const RUBIDIUM = {
  mass: 86.909180527 * ATOMIC_MASS_UNIT,
  wavelength: 780.241209686e-9,
  /** Natural width of the line, Hz. */
  linewidth: 6.0666e6,
} as const;

/** Intensity of each beam over the saturation intensity of the line. */
export const BEAM_INTENSITY = 0.1;

/** Speed an atom gains from one photon, m/s. */
export const RECOIL_SPEED = PLANCK_CONSTANT / (RUBIDIUM.mass * RUBIDIUM.wavelength);

/** Speed whose Doppler shift is one linewidth, m/s. */
export const LINEWIDTH_SPEED = RUBIDIUM.linewidth * RUBIDIUM.wavelength;

export interface BeamForces {
  /** Photons absorbed per second from the beam the atom moves towards (for v > 0). */
  against: number;
  /** Photons absorbed per second from the beam that runs with it (for v > 0). */
  along: number;
  /** Net acceleration, m/s². Positive in the direction of positive velocity. */
  acceleration: number;
}

/**
 * Two beams of the same colour from opposite sides. `detuning` is the laser's
 * frequency minus the atom's, in linewidths; negative is below resonance.
 * Low intensity: each beam scatters as if the other were absent.
 */
export function beamForces(velocity: number, detuning: number, s = BEAM_INTENSITY): BeamForces {
  const rate = (shifted: number) =>
    (Math.PI * RUBIDIUM.linewidth * s) / (1 + s + 4 * shifted * shifted);
  const shift = velocity / LINEWIDTH_SPEED;
  // An atom that moves towards a beam meets it at a higher frequency.
  const against = rate(detuning + shift);
  const along = rate(detuning - shift);
  return { against, along, acceleration: (along - against) * RECOIL_SPEED };
}

/** Lowest temperature of Doppler cooling, ħΓ/2k_B, K, for a line of `linewidth` Hz. */
export function dopplerLimit(linewidth: number): number {
  return (H_BAR * 2 * Math.PI * linewidth) / (2 * BOLTZMANN_CONSTANT);
}

/** Balance of cooling and recoil heating at low intensity, K; null when the light does not cool. */
export function dopplerTemperature(detuning: number): number | null {
  if (detuning >= 0) return null;
  const x = -2 * detuning;
  return (dopplerLimit(RUBIDIUM.linewidth) * (x + 1 / x)) / 2;
}

// ── One run of magnetic cooling, for the animated figure ─────────────────

/** Temperature of the pumped helium bath, K. */
export const DEMAG_BATH = BATH;
/** Scene seconds at which each step ends. */
export const DEMAG_ENDS = { magnetise: 3, isolate: 4, lower: 8 } as const;
export type DemagPhase = keyof typeof DEMAG_ENDS;

export interface DemagRunState {
  phase: DemagPhase;
  field: number;
  temperature: number;
  /** Spin entropy over R. */
  entropy: number;
}

/**
 * Chrome alum at scene time `t`: the field rises to `high` on the bath, the
 * link opens, the field falls to `low` with the salt on its own.
 */
export function demagRun(t: number, high: number, low: number): DemagRunState {
  const { magnetise, isolate, lower } = DEMAG_ENDS;
  const phase: DemagPhase = t < magnetise ? "magnetise" : t < isolate ? "isolate" : "lower";
  const share = phase === "lower" ? Math.min(1, (t - isolate) / (lower - isolate)) : 0;
  const field =
    phase === "magnetise" ? high * Math.max(0, t / magnetise) : high + (Math.min(low, high) - high) * share;
  const temperature = phase === "lower" ? isolatedTemperature(DEMAG_BATH, high, field) : DEMAG_BATH;
  return { phase, field, temperature, entropy: spinEntropy(field, temperature) };
}

/** T_f = T_i B_f/B_i, the formula that leaves out the neighbours, K. */
export function simpleDemagTemperature(high: number, low: number): number {
  return (DEMAG_BATH * Math.min(low, high)) / high;
}

/** The angle to the field, in radians, of a spin 3/2 with component m along it. */
export function spinTilt(m: number): number {
  return Math.acos(m / Math.sqrt(CHROME_ALUM.spin * (CHROME_ALUM.spin + 1)));
}

/** The level m of each of `count` spins, shared out as `levelShares` says and mixed in place. */
export function spinLevels(ratio: number, count: number): number[] {
  const shares = levelShares(ratio);
  return Array.from({ length: count }, (_, i) => {
    // A fixed shuffle: 7 has no factor in common with 24.
    const rank = (((i * 7) % count) + 0.5) / count;
    let sum = 0;
    let k = 0;
    while (k < shares.length - 1 && rank > sum + shares[k]!) sum += shares[k++]!;
    return CHROME_ALUM.spin - k;
  });
}
