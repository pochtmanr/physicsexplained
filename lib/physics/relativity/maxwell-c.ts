/**
 * Maxwell and the speed of light: the physics behind the FIG.02 figures.
 *
 *  1. `cFromMuEpsilon`, `mediumWaveSpeed`: the wave speed 1/√(με) of
 *     Maxwell's theory. Since 1983 c is exact by definition, and since 2019
 *     μ₀ and ε₀ are the measured numbers, so 1/√(μ₀ε₀) returns c to their
 *     measured precision. It is not a measurement of c.
 *  2. `fizeau…`: the toothed wheel of 1849.
 *  3. `foucault…`: the rotating mirror of 1862. The mirror turns by Δθ while
 *     the light is away; the reflected beam turns by twice as much.
 *  4. `hertzWavelength`, `standingWaveEnvelope`, `standingWaveNodes`: waves
 *     reflected from a metal wall, as in Karlsruhe in 1888.
 *
 * Pure TypeScript, SI units throughout.
 */

import { SPEED_OF_LIGHT } from "@/lib/physics/constants";

function requireFinite(values: Record<string, number>): void {
  for (const [name, value] of Object.entries(values)) {
    if (!Number.isFinite(value)) throw new RangeError(`${name} must be finite (got ${value})`);
  }
}

function requirePositive(values: Record<string, number>): void {
  requireFinite(values);
  for (const [name, value] of Object.entries(values)) {
    if (value <= 0) throw new RangeError(`${name} must be strictly positive (got ${value})`);
  }
}

// ── Published numbers ──────────────────────────────────────────────────────

/** Fizeau, Comptes rendus 29 (1849) 90: teeth, one-way distance (m), first eclipse (turns/s). */
export const FIZEAU_1849 = { teeth: 720, distance: 8633, firstEclipse: 12.6 } as const;

/** Fizeau's mean of 28 observations: 70 948 leagues of 25 to the degree (a degree is 10⁷ m / 90), in m/s. */
export const FIZEAU_1849_RESULT = (70948 * (1e7 / 90)) / 25;

/** Weber and Kohlrausch, Ann. Phys. 99 (1856) 10: Weber's constant, 439 450 × 10⁶ mm/s, in m/s. */
export const WEBER_CONSTANT_1856 = 4.3945e8;

/**
 * Foucault, Comptes rendus 55 (1862) 501 and 792: mirror (turns/s), rounded
 * result (m/s); lengths (m) as in his run of 19 September 1862, from the
 * Recueil des travaux scientifiques (1878), p. 224.
 */
export const FOUCAULT_1862 = { turns: 400, distance: 20.24, slitDistance: 1.026, result: 2.98e8 } as const;

/** Hertz, "On Electric Radiation" (1888): nodes in front of the metal wall, in m from it. */
export const HERTZ_1888_NODES = [0, 0.33, 0.65, 0.98] as const;

// ── The wave speed from two constants ──────────────────────────────────────

/** Speed of an electromagnetic wave from permeability and permittivity, 1/√(με). */
export function cFromMuEpsilon(mu0: number, eps0: number): number {
  requirePositive({ mu0, eps0 });
  return 1 / Math.sqrt(mu0 * eps0);
}

/** Wave speed in an insulator with relative permeability and permittivity μᵣ, εᵣ. */
export function mediumWaveSpeed(relativeMu: number, relativeEps: number, c: number = SPEED_OF_LIGHT): number {
  requirePositive({ relativeMu, relativeEps, c });
  return c / Math.sqrt(relativeMu * relativeEps);
}

// ── Fizeau's toothed wheel ─────────────────────────────────────────────────

/** Time for light to go out to a mirror at `distance` and come back, 2L/c. */
export function roundTripTime(distance: number, c: number = SPEED_OF_LIGHT): number {
  requirePositive({ c });
  if (!(distance >= 0)) throw new RangeError(`distance must be non-negative (got ${distance})`);
  return (2 * distance) / c;
}

/** How far the rim moves while the light is away, in tooth-and-gap periods: N·n·2L/c. */
export function fizeauRimShift(turns: number, teeth: number, distance: number, c: number = SPEED_OF_LIGHT): number {
  requireFinite({ turns });
  requirePositive({ teeth });
  return teeth * turns * roundTripTime(distance, c);
}

/** Whether the light spot faces a gap when the rim has moved by `phase` periods; at phase 0 it faces the middle of one. */
export function wheelOpen(phase: number): boolean {
  const p = phase + 0.25;
  return p - Math.floor(p) < 0.5;
}

/**
 * Share of the light sent out that comes back through the wheel, 0 to 1, for
 * teeth as wide as the gaps and a point image on the rim. A triangle wave in
 * the rim shift: 1 at whole periods, 0 half-way between.
 */
export function fizeauReturn(turns: number, teeth: number, distance: number, c: number = SPEED_OF_LIGHT): number {
  const s = fizeauRimShift(turns, teeth, distance, c);
  return Math.abs(1 - 2 * (s - Math.floor(s)));
}

/** Wheel speed (turns/s) of the k-th eclipse, (2k − 1)c / 4NL. */
export function fizeauEclipse(order: number, teeth: number, distance: number, c: number = SPEED_OF_LIGHT): number {
  requirePositive({ order, teeth, distance, c });
  return ((2 * order - 1) * c) / (4 * teeth * distance);
}

/** The speed of light from the wheel speed at the k-th eclipse, 4NLn / (2k − 1). */
export function cFromFizeau(turns: number, teeth: number, distance: number, order = 1): number {
  requirePositive({ turns, teeth, distance, order });
  return (4 * teeth * distance * turns) / (2 * order - 1);
}

// ── Foucault's rotating mirror ─────────────────────────────────────────────

/**
 * Angle (rad) the MIRROR turns while the light goes to the fixed mirror and
 * back: Δθ = (2π·rpm/60)·(2·distance/c). `distance` is one way.
 */
export function foucaultRotation(distance: number, rpm: number, c: number = SPEED_OF_LIGHT): number {
  requireFinite({ distance, rpm, c });
  return ((2 * Math.PI * rpm) / 60) * roundTripTime(distance, c);
}

/** The speed of light from the angle the mirror turned (inverse of `foucaultRotation`). */
export function cFromFoucault(distance: number, rpm: number, deltaTheta: number): number {
  requirePositive({ deltaTheta });
  return (((2 * Math.PI * rpm) / 60) * 2 * distance) / deltaTheta;
}

/**
 * Shift of the slit's image (m) at `slitDistance` from the rotating mirror:
 * the beam turns by 2Δθ, so d = 8π·n·L·r/c. Foucault's own formula.
 */
export function foucaultImageShift(
  turns: number,
  distance: number,
  slitDistance: number,
  c: number = SPEED_OF_LIGHT,
): number {
  return 2 * foucaultRotation(distance, turns * 60, c) * slitDistance;
}

/** The speed of light from a measured image shift, 8π·n·L·r/d. */
export function cFromImageShift(turns: number, distance: number, slitDistance: number, shift: number): number {
  requirePositive({ shift });
  return (8 * Math.PI * turns * distance * slitDistance) / shift;
}

// ── Hertz's standing waves ─────────────────────────────────────────────────

/** Wavelength in vacuum (very nearly in air) at a given frequency, c/f. */
export function hertzWavelength(frequency: number, c: number = SPEED_OF_LIGHT): number {
  requirePositive({ frequency });
  return c / frequency;
}

/** Electric amplitude at `x` metres from a perfectly reflecting wall, as a share of its largest value. */
export function standingWaveEnvelope(x: number, wavelength: number): number {
  requirePositive({ wavelength });
  return Math.abs(Math.sin((2 * Math.PI * x) / wavelength));
}

/** Distances from the wall (m), the wall included, where the electric field stays zero, up to `max`. */
export function standingWaveNodes(wavelength: number, max: number): number[] {
  requirePositive({ wavelength });
  const nodes: number[] = [];
  for (let k = 0; (k * wavelength) / 2 <= max + 1e-12; k++) nodes.push((k * wavelength) / 2);
  return nodes;
}

/** Speed from the spacing of neighbouring nodes and the frequency, 2·spacing·f. */
export function speedFromNodes(spacing: number, frequency: number): number {
  requirePositive({ spacing, frequency });
  return 2 * spacing * frequency;
}
