/**
 * Two paths, two amplitudes (QM § 05 · FIG.08).
 *
 * Each slit contributes a complex amplitude; their sum squared is the chance
 * of a hit. Intensities are in units of ONE slit at the middle of the screen,
 * as in `lib/physics/double-slit.ts`, whose seeded landing points this reuses.
 * Lengths in metres, phases in radians.
 */

export interface TwoSlitSetup {
  /** Wavelength. */
  lambda: number;
  /** Distance between slit centres. */
  d: number;
  /** Width of each slit. */
  a: number;
  /** Slits to screen. */
  L: number;
}

function sinc(x: number): number {
  return Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x;
}

function sine(y: number, L: number): number {
  return y / Math.hypot(y, L);
}

/** Phase by which one path runs ahead of the other at height y. */
export function pathPhase(y: number, s: TwoSlitSetup): number {
  return (2 * Math.PI * s.d * sine(y, s.L)) / s.lambda;
}

/** Real amplitude of one slit at height y; its square is the one-slit pattern. */
export function slitAmplitude(y: number, s: TwoSlitSetup): number {
  return sinc((Math.PI * s.a * sine(y, s.L)) / s.lambda);
}

export interface Phasors {
  first: { re: number; im: number };
  second: { re: number; im: number };
  sum: { re: number; im: number };
  /** |first + second|². */
  intensity: number;
}

/** The two amplitudes at height y, turned by ±half the phase difference. */
export function phasors(y: number, s: TwoSlitSetup): Phasors {
  const r = slitAmplitude(y, s);
  const half = pathPhase(y, s) / 2;
  const first = { re: r * Math.cos(half), im: r * Math.sin(half) };
  const second = { re: r * Math.cos(half), im: -r * Math.sin(half) };
  const sum = { re: first.re + second.re, im: first.im + second.im };
  return { first, second, sum, intensity: sum.re ** 2 + sum.im ** 2 };
}

/** Distance between bright fringes near the middle: λL/d. */
export function matterFringeSpacing(s: TwoSlitSetup): number {
  return (s.lambda * s.L) / s.d;
}

// ---- Which path? ----

/**
 * Best fringe contrast left when the path can be told apart to degree D
 * (0: not at all, 1: with certainty). For a pure state D² + V² = 1; noise can
 * only lower V (Englert, Phys. Rev. Lett. 77, 2154, 1996).
 */
export function visibilityFor(distinguishability: number): number {
  return Math.sqrt(Math.max(0, 1 - distinguishability ** 2));
}

/** Chance of naming the path correctly from the record: (1 + D)/2. */
export function pathGuess(distinguishability: number): number {
  return (1 + distinguishability) / 2;
}

/** Contrast (I_max − I_min)/(I_max + I_min). */
export function contrast(max: number, min: number): number {
  return max + min === 0 ? 0 : (max - min) / (max + min);
}

/** Two-slit pattern whose fringes have contrast V: 2A²(1 + V cos φ). */
export function patternWithVisibility(y: number, s: TwoSlitSetup, visibility: number): number {
  return 2 * slitAmplitude(y, s) ** 2 * (1 + visibility * Math.cos(pathPhase(y, s)));
}

/**
 * Quantum eraser: hits sorted by the marker's two outcomes. Each half has full
 * fringes, shifted by half a fringe; together they are the smooth pattern.
 */
export function eraserPattern(y: number, s: TwoSlitSetup, outcome: "plus" | "minus"): number {
  const sign = outcome === "plus" ? 1 : -1;
  return slitAmplitude(y, s) ** 2 * (1 + sign * Math.cos(pathPhase(y, s)));
}
