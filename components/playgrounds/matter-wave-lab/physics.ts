/**
 * The Matter Wave Lab's own numbers. The physics is imported from the shared
 * modules (matter-waves.ts, two-path.ts, electron-diffraction.ts and the
 * seeded landings of double-slit.ts); this file only adds what the bench needs
 * on top of them:
 *
 *   - the ranges each particle's experiments have used;
 *   - the density of hits on the screen for each target, and the window of
 *     the screen that is shown;
 *   - relative strengths of a powder's rings;
 *   - an estimate of the fringe contrast from the hits alone.
 *
 * Lengths are metres in the functions; the state keeps slits in nanometres.
 */

import { BOHR_RADIUS, ELECTRON_VOLT, SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { binShares, landingPoints, seededRandom } from "@/lib/physics/double-slit";
import {
  FCC_CELL,
  FCC_REFLECTIONS,
  cubicPlaneSpacing,
  ringRadius,
  type FoilMetal,
} from "@/lib/physics/quantum/electron-diffraction";
import {
  PARTICLE_MASS,
  deBroglieWavelength,
  momentumFromKinetic,
  momentumFromSpeed,
  speedFromMomentum,
} from "@/lib/physics/quantum/matter-waves";
import {
  matterFringeSpacing,
  pathPhase,
  patternWithVisibility,
  slitAmplitude,
  visibilityFor,
  type TwoSlitSetup,
} from "@/lib/physics/quantum/two-path";
import type { MatterWaveLabState } from "./schema";

/* ---------------------------------------------------------------- ranges */

export const PARTICLE_IDS = ["electron", "neutron", "helium", "c60"] as const;
export type ParticleId = (typeof PARTICLE_IDS)[number];
export const TARGET_IDS = ["one", "two", "foil"] as const;
export type TargetId = (typeof TARGET_IDS)[number];
export const FOIL_IDS = ["gold", "aluminium"] as const satisfies readonly FoilMetal[];

export type Range = readonly [min: number, max: number];

export interface Bench {
  /** Accelerating voltage (electrons, V) or speed (the others, m/s). */
  drive: Range;
  /** Slits to screen, or foil to screen, m. */
  distance: Range;
  defaults: { drive: number; distance: number };
}

export interface ParticleBench {
  driveIs: "volts" | "speed";
  slits: Bench & {
    /** Slit width and centre-to-centre spacing, nm. */
    a: Range;
    d: Range;
    defaults: { a: number; d: number };
  };
  /** Null for the atoms and molecules: they do not pass through a metal foil. */
  foil: Bench | null;
}

/**
 * What each particle's bench offers. The ranges enclose published experiments:
 * electrons through 50 nm slits (Bach et al. 2013) to Jönsson's 0.5 µm ones;
 * neutrons through 22 µm slits 5 m from the detector (Zeilinger et al. 1988);
 * helium atoms through 1 µm slits 8 µm apart, 64 cm away (Carnal & Mlynek
 * 1991); C₆₀ at a grating of 100 nm period, 1.2 m away (Vienna). Foils:
 * G. P. Thomson's 17.5–61 kV and 32.5 cm. Neutrons at the foil are fast enough
 * for the first ring to fall on a flat screen.
 */
export const BENCHES: Readonly<Record<ParticleId, ParticleBench>> = {
  electron: {
    driveIs: "volts",
    slits: {
      drive: [50, 200_000],
      distance: [0.1, 1.5],
      a: [50, 1000],
      d: [200, 4000],
      defaults: { drive: 50_000, distance: 0.35, a: 500, d: 2000 },
    },
    foil: { drive: [10_000, 200_000], distance: [0.1, 1], defaults: { drive: 39_400, distance: 0.325 } },
  },
  neutron: {
    driveIs: "speed",
    slits: {
      drive: [100, 4000],
      distance: [1, 5],
      a: [10_000, 60_000],
      d: [40_000, 300_000],
      defaults: { drive: 214, distance: 5, a: 22_000, d: 126_000 },
    },
    foil: { drive: [2200, 6000], distance: [0.1, 1], defaults: { drive: 4000, distance: 0.5 } },
  },
  helium: {
    driveIs: "speed",
    slits: {
      drive: [300, 3000],
      distance: [0.2, 2],
      a: [500, 4000],
      d: [2000, 20_000],
      defaults: { drive: 968, distance: 0.64, a: 1000, d: 8000 },
    },
    foil: null,
  },
  c60: {
    driveIs: "speed",
    slits: {
      drive: [80, 300],
      distance: [0.5, 2],
      a: [25, 75],
      d: [100, 400],
      defaults: { drive: 200, distance: 1.2, a: 55, d: 100 },
    },
    foil: null,
  },
};

/** Two slits must leave some wall between them: d ≥ 1.25 a. */
export const MIN_SPACING_RATIO = 1.25;

const clamp = (v: number, [min, max]: Range) => Math.min(max, Math.max(min, v));

export function benchOf(particle: ParticleId, target: TargetId): Bench {
  const bench = BENCHES[particle];
  return target === "foil" && bench.foil ? bench.foil : bench.slits;
}

/** The nearest state the bench can really be in; shared links pass through here. */
export function normaliseState(state: MatterWaveLabState): MatterWaveLabState {
  const particle = BENCHES[state.particle];
  const target = state.target === "foil" && !particle.foil ? "two" : state.target;
  const bench = benchOf(state.particle, target);
  const a = clamp(state.a, particle.slits.a);
  return {
    ...state,
    target,
    drive: clamp(state.drive, bench.drive),
    distance: clamp(state.distance, bench.distance),
    a,
    d: clamp(Math.max(state.d, MIN_SPACING_RATIO * a), particle.slits.d),
  };
}

/** Settings to load when another particle goes into the source. */
export function particlePatch(particle: ParticleId, target: TargetId): Partial<MatterWaveLabState> {
  const allowed = target === "foil" && !BENCHES[particle].foil ? "two" : target;
  return { particle, target: allowed, ...BENCHES[particle].slits.defaults, ...benchOf(particle, allowed).defaults };
}

/** Settings to load when the target changes; slits and foil need different distances. */
export function targetPatch(particle: ParticleId, from: TargetId, to: TargetId): Partial<MatterWaveLabState> {
  if ((from === "foil") === (to === "foil")) return { target: to };
  const { drive, distance } = benchOf(particle, to).defaults;
  return { target: to, drive, distance };
}

/* -------------------------------------------------------------- readings */

export interface BeamReadings {
  /** De Broglie wavelength, m. */
  lambda: number;
  /** kg·m/s. */
  momentum: number;
  /** m/s. */
  speed: number;
  /** Speed as a share of the speed of light. */
  beta: number;
  kineticEv: number;
}

export function beamReadings(particle: ParticleId, drive: number): BeamReadings {
  const mass = PARTICLE_MASS[particle];
  const momentum =
    BENCHES[particle].driveIs === "volts"
      ? momentumFromKinetic(mass, drive * ELECTRON_VOLT)
      : momentumFromSpeed(mass, drive);
  const speed = speedFromMomentum(mass, momentum);
  // p²/(E + mc²): the kinetic energy without subtracting two nearly equal numbers.
  const mc = mass * SPEED_OF_LIGHT;
  const kinetic = momentum ** 2 / (mass + Math.hypot(momentum, mc) / SPEED_OF_LIGHT);
  return {
    lambda: deBroglieWavelength(momentum),
    momentum,
    speed,
    beta: speed / SPEED_OF_LIGHT,
    kineticEv: kinetic / ELECTRON_VOLT,
  };
}

export function slitSetup(state: MatterWaveLabState): TwoSlitSetup {
  return {
    lambda: beamReadings(state.particle, state.drive).lambda,
    d: state.d * 1e-9,
    a: state.a * 1e-9,
    L: state.distance,
  };
}

/** Middle of the screen to the first dark band of one slit, about λL/a. */
export function darkBand(s: TwoSlitSetup): number {
  return (s.lambda * s.L) / s.a;
}

/* ----------------------------------------------------------------- rings */

export interface Ring {
  hkl: readonly [number, number, number];
  label: string;
  /** Spacing of the planes, m. */
  spacing: number;
  /** m on the screen. */
  radius: number;
  /** Share of the scattered particles, the rings' shares adding to 1. */
  share: number;
}

const ATOMIC_NUMBER: Readonly<Record<FoilMetal, number>> = { gold: 79, aluminium: 13 };

/** Equivalent planes (hkl) of a cubic crystal: orderings times signs. */
export function multiplicity(hkl: readonly [number, number, number]): number {
  const distinct = new Set(hkl).size;
  const orderings = distinct === 1 ? 1 : distinct === 2 ? 3 : 6;
  return orderings * 2 ** hkl.filter((n) => n !== 0).length;
}

/**
 * Rings a foil of many small crystals makes. The radii are computed. The
 * shares are the textbook powder formula, multiplicity × f² / sin θ, where f
 * is that of a screened charge for electrons, 1/(q² + 1/r²) with the
 * Thomas–Fermi radius r, and the same at every angle for neutrons, which the
 * tiny nuclei scatter. Thermal motion and absorption are left out.
 */
export function foilRings(lambda: number, metal: FoilMetal, distance: number, particle: ParticleId): Ring[] {
  const screening = (0.8853 * BOHR_RADIUS) / Math.cbrt(ATOMIC_NUMBER[metal]);
  const rings: Ring[] = [];
  for (const hkl of FCC_REFLECTIONS) {
    const spacing = cubicPlaneSpacing(FCC_CELL[metal], hkl);
    const radius = ringRadius(lambda, spacing, distance);
    if (radius === null) continue;
    const q = (2 * Math.PI * screening) / spacing;
    const f = particle === "electron" ? 1 / (q * q + 1) : 1;
    // 1/sin θ = 2d/λ, and λ is common to all rings.
    rings.push({ hkl, label: hkl.join(""), spacing, radius, share: multiplicity(hkl) * f * f * spacing });
  }
  const total = rings.reduce((sum, r) => sum + r.share, 0);
  return rings.map((r) => ({ ...r, share: r.share / total }));
}

/* ---------------------------------------------------------------- screen */

/** The next "round" length at or above x: 1, 1.5, 2, 3, 5 or 7 times a power of ten. */
export function roundUp(x: number): number {
  const power = 10 ** Math.floor(Math.log10(x) + 1e-9);
  const lead = x / power;
  const step = [1, 1.5, 2, 3, 5, 7, 10].find((n) => n >= lead - 1e-9) ?? 10;
  return step * power;
}

/** Widest flat screen for the rings: 1.5 times its distance from the foil. */
const FOIL_SCREEN_MAX = 1.5;

export interface ScreenModel {
  /** The window shows the screen from −half to half, m. */
  half: number;
  /**
   * Chance density of a hit, any scale: against position for slits, against
   * distance from the centre for the foil (symmetric in its argument).
   */
  density: (x: number) => number;
  rings: Ring[];
}

/**
 * The window steps through round sizes, so that a longer wavelength visibly
 * widens the pattern until the next step, and the axis always says which.
 */
export function screenModel(state: MatterWaveLabState): ScreenModel {
  const s = slitSetup(state);
  if (state.target === "foil") {
    const rings = foilRings(s.lambda, state.metal, s.L, state.particle);
    const reach = Math.min(FOIL_SCREEN_MAX * s.L, 1.08 * Math.max(...rings.map((r) => r.radius)));
    const width = 0.012 * reach;
    return {
      half: roundUp(reach),
      rings,
      density: (x) => rings.reduce((sum, r) => sum + r.share * Math.exp(-(((Math.abs(x) - r.radius) / width) ** 2) / 2), 0),
    };
  }
  if (state.target === "one") {
    return { half: roundUp(2.4 * darkBand(s)), rings: [], density: (x) => slitAmplitude(x, s) ** 2 };
  }
  const visibility = visibilityFor(state.which);
  return {
    half: roundUp(Math.min(1.5 * darkBand(s), 7 * matterFringeSpacing(s))),
    rings: [],
    density: (x) => patternWithVisibility(x, s, visibility),
  };
}

/* ------------------------------------------------------------------ hits */

/** Hits one screen can hold. */
export const HITS_MAX = 40_000;
export const BINS = 120;

/** Two random numbers for every hit, the same in every run. */
export interface Draws {
  across: Float32Array;
  along: Float32Array;
}

export function makeDraws(count = HITS_MAX): Draws {
  const across = seededRandom(1924);
  const along = seededRandom(1927);
  return {
    across: Float32Array.from({ length: count }, across),
    along: Float32Array.from({ length: count }, along),
  };
}

export interface Landings {
  screen: ScreenModel;
  /** Hit i on the screen in units of `half`, −1 to 1; y is the same for the foil, −1 to 1 along the slits otherwise. */
  x: Float32Array;
  y: Float32Array;
  /** Histogram bin of hit i: position for slits, distance from the centre for the foil. */
  bin: Uint8Array;
  /** Share of the hits expected in each bin. */
  shares: number[];
}

/** Where every hit lands: each keeps its random numbers, so a control moves the hits instead of redrawing them. */
export function landHits(state: MatterWaveLabState, draws: Draws): Landings {
  const screen = screenModel(state);
  const { half, density } = screen;
  const n = draws.across.length;
  const at = landingPoints(draws.across, density, half);
  const x = new Float32Array(n);
  const y = new Float32Array(n);
  const bin = new Uint8Array(n);
  const foil = state.target === "foil";
  for (let i = 0; i < n; i++) {
    const r = at[i] / half;
    if (foil) {
      // Signed distance from the centre, and half a turn of angle.
      const angle = Math.PI * draws.along[i];
      x[i] = r * Math.cos(angle);
      y[i] = r * Math.sin(angle);
      bin[i] = Math.min(BINS - 1, Math.floor(Math.abs(r) * BINS));
    } else {
      x[i] = r;
      y[i] = 2 * draws.along[i] - 1;
      bin[i] = Math.min(BINS - 1, Math.max(0, Math.floor(((r + 1) / 2) * BINS)));
    }
  }
  const shares = foil
    ? foldShares(binShares(density, half, 2 * BINS))
    : binShares(density, half, BINS);
  return { screen, x, y, bin, shares };
}

/** Shares against position turned into shares against distance from the centre. */
function foldShares(shares: number[]): number[] {
  const middle = shares.length / 2;
  return Array.from({ length: middle }, (_, i) => shares[middle + i] + shares[middle - 1 - i]);
}

/* -------------------------------------------------------------- contrast */

export interface MeasuredContrast {
  value: number;
  /** One standard error. */
  error: number;
}

/**
 * Fringe contrast from the hits alone. For the pattern A²(1 + V cos φ) the
 * mean of cos φ over the hits is (C₁ + V C₂)/(C₀ + V C₁), where C_k is A²cos^kφ
 * added up over the window; solving for V gives the estimate.
 */
export function contrastEstimator(s: TwoSlitSetup, half: number): (meanCos: number, hits: number) => MeasuredContrast {
  let c0 = 0;
  let c1 = 0;
  let c2 = 0;
  const cells = 4000;
  for (let i = 0; i < cells; i++) {
    const x = -half + ((i + 0.5) * 2 * half) / cells;
    const w = slitAmplitude(x, s) ** 2;
    const cos = Math.cos(pathPhase(x, s));
    c0 += w;
    c1 += w * cos;
    c2 += w * cos * cos;
  }
  return (meanCos, hits) => {
    const raw = (meanCos * c0 - c1) / (c2 - meanCos * c1);
    const value = Math.min(1, Math.max(0, raw));
    const slope = (c2 * c0 - c1 * c1) / (c0 + value * c1) ** 2;
    // cos φ spreads by at most about 1/√2 over a fringe.
    return { value, error: Math.SQRT1_2 / Math.sqrt(hits) / slope };
  };
}

/** Hits needed before the contrast from the hits means anything. */
export const CONTRAST_MIN_HITS = 200;

/* ------------------------------------------------------------------ rate */

/** Hits a second. */
export const RATE_MIN = 1;
export const RATE_MAX = 2000;

/** Mean distance along the beam between one hit's particle and the next, m. */
export function meanGap(speed: number, rate: number): number {
  return speed / rate;
}

/* ----------------------------------------------------------------- ruler */

/** Log ruler: 1 pm to 0.1 mm. */
export const RULER: Range = [1e-12, 1e-4];

/** Height on the ruler, 0 at the smallest length and 1 at the largest. */
export function rulerFraction(length: number): number {
  const [lo, hi] = RULER;
  return Math.min(1, Math.max(0, Math.log(length / lo) / Math.log(hi / lo)));
}

/**
 * Sizes to compare with. Hydrogen: twice the Bohr radius. C₆₀: about 1 nm
 * across (Nairz, Arndt & Zeilinger 2003). Green light: 550 nm.
 */
export const RULER_SIZES = [
  { id: "hydrogen", length: 2 * BOHR_RADIUS },
  { id: "c60", length: 1e-9 },
  { id: "green", length: 550e-9 },
] as const;
