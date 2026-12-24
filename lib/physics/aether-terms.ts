/**
 * The luminiferous aether as three testable ideas, and the searches for its wind.
 * Used by the dictionary figures for "luminiferous aether" and "Michelson–Morley experiment".
 */
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { EARTH_ORBITAL_SPEED, predictedFringeShift } from "@/lib/physics/relativity/michelson-morley";
import { aberrationConstant } from "@/lib/physics/stellar-aberration";

export type AetherModel = "still" | "carried" | "partial" | "none";
export type AetherTest = "aberration" | "water" | "fringe";

/** Refractive index of water for yellow light. */
export const WATER_INDEX = 1.33;

/** Share of the speed of a transparent body that Fresnel (1818) lets the light inside it take over: 1 − 1/n². */
export function fresnelDrag(n: number): number {
  if (n < 1) throw new RangeError(`fresnelDrag: n must be at least 1 (got ${n})`);
  return 1 - 1 / (n * n);
}

/** What was measured: value, and the uncertainty or the upper limit in the same unit. */
export const AETHER_MEASURED: Record<AetherTest, { value: number; error: number }> = {
  // Constant of aberration, arcseconds (J2000).
  aberration: { value: 20.4955, error: 0 },
  // Michelson and Morley 1886, light in moving water.
  water: { value: 0.434, error: 0.02 },
  // Michelson and Morley 1887: below a twentieth of the expected 0.4 fringe.
  fringe: { value: 0, error: 0.02 },
};

/** Arm (one way, folded) and wavelength that give the 0.4 fringe of the 1887 paper: 2 × 10⁷ waves in 11 m. */
export const ARM_1887 = 11;
export const WAVE_1887 = 5.5e-7;

/** Result that each idea of the aether predicts for each test. "none" is special relativity. */
export function aetherPrediction(model: AetherModel, test: AetherTest): number {
  if (test === "aberration") return model === "carried" ? 0 : aberrationConstant(EARTH_ORBITAL_SPEED);
  if (test === "water") {
    if (model === "still") return 0;
    if (model === "carried") return 1;
    return fresnelDrag(WATER_INDEX);
  }
  if (model === "carried" || model === "none") return 0;
  return predictedFringeShift(ARM_1887, WAVE_1887, EARTH_ORBITAL_SPEED);
}

/** Does the prediction agree with the measurement, within its error (or 1 % for the aberration)? */
export function aetherAgrees(model: AetherModel, test: AetherTest): boolean {
  const { value, error } = AETHER_MEASURED[test];
  return Math.abs(aetherPrediction(model, test) - value) <= Math.max(error, 0.01 * value);
}

/**
 * Height at `x` of the line of flow that comes in at `y0`, for a fluid that streams smoothly round a
 * carried region of radius `a`: y(1 − a²/r²) = y0. A picture of the idea, not Stokes's own solution.
 */
export function flowLineHeight(x: number, y0: number, a: number): number {
  const sign = y0 < 0 ? -1 : 1;
  const target = Math.abs(y0);
  let lo = Math.sqrt(Math.max(0, a * a - x * x));
  let hi = target + a + 1e-9;
  for (let i = 0; i < 60; i++) {
    const y = (lo + hi) / 2;
    if (y * (1 - (a * a) / (x * x + y * y)) < target) lo = y;
    else hi = y;
  }
  return (sign * (lo + hi)) / 2;
}

/**
 * Speed of light found in a laboratory that moves at `beta` (in units of c) through a still aether,
 * for light sent at the angle `theta` from the direction of motion, by the Galilean rule. In units of c.
 */
export function speedInWind(beta: number, theta: number): number {
  if (Math.abs(beta) >= 1) throw new RangeError(`speedInWind: |beta| must be below 1 (got ${beta})`);
  return Math.sqrt(1 - (beta * Math.sin(theta)) ** 2) - beta * Math.cos(theta);
}

/** Mean speed over the way out at `theta` and the way back, in units of c. */
export function roundTripSpeed(beta: number, theta: number): number {
  return 2 / (1 / speedInWind(beta, theta) + 1 / speedInWind(beta, theta + Math.PI));
}

/** One run of a Michelson interferometer: arm (m), expected and largest possible observed shift (fringes). */
export interface AetherSearch {
  id: string;
  year: string;
  arm: number;
  expected: number;
  limit: number;
}

/** Published runs, for a wind of 30 km/s. Table after Shankland and others (1955). */
export const AETHER_SEARCHES: readonly AetherSearch[] = [
  { id: "michelson1881", year: "1881", arm: 1.2, expected: 0.04, limit: 0.02 },
  { id: "michelsonMorley", year: "1887", arm: 11, expected: 0.4, limit: 0.01 },
  { id: "morleyMiller", year: "1902–04", arm: 32.2, expected: 1.13, limit: 0.015 },
  { id: "miller", year: "1925–26", arm: 32, expected: 1.12, limit: 0.088 },
  { id: "kennedy", year: "1926", arm: 2, expected: 0.07, limit: 0.002 },
  { id: "illingworth", year: "1927", arm: 2, expected: 0.07, limit: 0.0004 },
  { id: "pease", year: "1929", arm: 25.9, expected: 0.9, limit: 0.01 },
  { id: "joos", year: "1930", arm: 21, expected: 0.75, limit: 0.002 },
];

/** Fastest aether wind (m/s) that a run still allows. The shift grows with the square of the speed. */
export function windLimit({ expected, limit }: Pick<AetherSearch, "expected" | "limit">, v = 3e4): number {
  return v * Math.sqrt(limit / expected);
}

/** First-order and second-order size of the effect for the Earth: v/c and v²/2c². */
export const EARTH_BETA = EARTH_ORBITAL_SPEED / SPEED_OF_LIGHT;
