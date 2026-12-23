/**
 * Single electrons through two real slits (QM § 05 · FIG.08).
 *
 * The geometry and the clock of two published experiments, the film that
 * FIG.08a plays, the arrow picture of FIG.08b and the sorting of FIG.08c.
 * Patterns come from `two-path.ts`, landing points from `double-slit.ts`.
 */

import { ELECTRON_MASS, PLANCK_CONSTANT } from "@/lib/physics/constants";
import { electronWavelength, speedFromMomentum } from "./matter-waves";
import { pathPhase, slitAmplitude, type TwoSlitSetup } from "./two-path";

/**
 * Bach, Pope, Liou & Batelaan, New J. Phys. 15, 033018 (2013): 600 eV
 * electrons, slits 62 nm wide and 272 nm apart. The magnified distance to the
 * detector is not used: with L = 1 m a height of 1 mm on the screen is an
 * angle of 1 mrad, and the figure's axis is that angle.
 */
export const NEBRASKA: TwoSlitSetup = { lambda: electronWavelength(600), d: 272e-9, a: 62e-9, L: 1 };
/** Electrons a second in the pattern with both slits open ("about 1 Hz"). */
export const NEBRASKA_RATE = 1;
/** Electron counts of the frames printed in the paper's figure 3 (without the first, 2). */
export const NEBRASKA_FRAMES = [7, 209, 1004, 6235] as const;

/**
 * Jönsson, Z. Phys. 161, 454 (1961): 50 kV electrons, slits 0.5 µm wide and
 * 2.0 µm apart in copper foil, pattern formed 350 mm behind them.
 */
export const JONSSON: TwoSlitSetup = { lambda: electronWavelength(50e3), d: 2e-6, a: 0.5e-6, L: 0.35 };

// ---- The film of FIG.08a ----

/** Lab seconds in a full run: 20 000 electrons with both slits open. */
export const FILM_LAB_SECONDS = 20_000;
export const FILM_SECONDS = 20;
/** Sets how slowly the film starts: about this many lab seconds pass in the first 1.6 s. */
const FILM_SLOW_START = 4;
const FILM_GROWTH = Math.log(FILM_LAB_SECONDS / FILM_SLOW_START + 1) / FILM_SECONDS;

/** Lab time shown at film time t. The film runs faster and faster. */
export function labSeconds(t: number): number {
  return Math.min(FILM_LAB_SECONDS, FILM_SLOW_START * (Math.exp(FILM_GROWTH * t) - 1));
}

/** Film time at which `lab` seconds have passed. */
export function filmTime(lab: number): number {
  return Math.min(FILM_SECONDS, Math.log(lab / FILM_SLOW_START + 1) / FILM_GROWTH);
}

/** Electrons detected after `lab` seconds: half as many when one slit is covered. */
export function electronsDetected(lab: number, covered: boolean): number {
  return Math.floor(lab * NEBRASKA_RATE * (covered ? 0.5 : 1) + 1e-6);
}

/** Mean distance between electrons that follow each other at `rate` per second. */
export function electronGap(volts: number, rate: number): number {
  return speedFromMomentum(ELECTRON_MASS, PLANCK_CONSTANT / electronWavelength(volts)) / rate;
}

/** Pattern in units of one slit's peak: both slits, or one of them covered. */
export function openPattern(y: number, s: TwoSlitSetup, covered: boolean): number {
  const one = slitAmplitude(y, s) ** 2;
  return covered ? one : 2 * one * (1 + Math.cos(pathPhase(y, s)));
}

// ---- The arrows of FIG.08b ----

export interface Arrows {
  /** Length of each amplitude arrow (negative beyond the first dark edge of a slit's pattern). */
  length: number;
  /** Tip of the first arrow, drawn from the origin along +x. */
  first: { x: number; y: number };
  /** Tip of the second arrow, drawn from the tip of the first: also the tip of the sum. */
  sum: { x: number; y: number };
  /** Phase of the second path behind the first, radians. */
  phase: number;
  /** |ψ₁ + ψ₂|². */
  added: number;
  /** |ψ₁|² + |ψ₂|². */
  squaresAdded: number;
}

/**
 * The two amplitudes head to tail. Only the angle between them matters, so the
 * first is held still and the second turns by the phase difference.
 */
export function arrows(y: number, s: TwoSlitSetup): Arrows {
  const length = slitAmplitude(y, s);
  const phase = pathPhase(y, s);
  const sum = { x: length * (1 + Math.cos(phase)), y: length * Math.sin(phase) };
  return {
    length,
    first: { x: length, y: 0 },
    sum,
    phase,
    added: sum.x ** 2 + sum.y ** 2,
    squaresAdded: 2 * length ** 2,
  };
}

/** Difference in length between the two paths to height y, d·sin θ. */
export function pathDifference(y: number, s: TwoSlitSetup): number {
  return (s.d * y) / Math.hypot(y, s.L);
}

/** The angle written between −180° and 180°. */
export function wrapDegrees(phase: number): number {
  const deg = (phase * 180) / Math.PI;
  const turned = ((deg % 360) + 360) % 360;
  return turned > 180 ? turned - 360 : turned;
}

// ---- The sorting of FIG.08c ----

/**
 * One group of hits after the path record has been erased. The marker's two
 * states overlap by V; asking which SUM or DIFFERENCE of them it is in splits
 * the hits into two groups of shares (1 ± V)/2, each with full fringes. They
 * add up to 2A²(1 + V cos φ). At V = 0 this is `eraserPattern`.
 */
export function erasedGroup(y: number, s: TwoSlitSetup, visibility: number, group: "sum" | "difference"): number {
  const sign = group === "sum" ? 1 : -1;
  return (1 + sign * visibility) * slitAmplitude(y, s) ** 2 * (1 + sign * Math.cos(pathPhase(y, s)));
}

/** Chance that a hit at y belongs to the "sum" group. */
export function sumGroupChance(y: number, s: TwoSlitSetup, visibility: number): number {
  const plus = erasedGroup(y, s, visibility, "sum");
  const minus = erasedGroup(y, s, visibility, "difference");
  return plus + minus === 0 ? 0.5 : plus / (plus + minus);
}
