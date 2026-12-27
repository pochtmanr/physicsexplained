/**
 * FIG.19a and FIG.19b: what the two figures of
 * equipartition-and-degrees-of-freedom draw. React-free; the iOS port mirrors
 * this file.
 */
import { BOLTZMANN_CONSTANT, H_BAR } from "../constants";
import { einsteinFactor } from "./equipartition";
import { GAMMA_GASES, HYDROGEN_THETA_ROT, cvOverR } from "./gas-gamma";

export { HYDROGEN_THETA_ROT };

// ---- FIG.19a: counting the squares ----

export type DofCaseId = "helium" | "nitrogen" | "hotNitrogen" | "crystal";

export interface DofCase {
  id: DofCaseId;
  /** Quadratic terms from moving along three directions. */
  translation: number;
  /** Quadratic terms from turning. */
  rotation: number;
  /** Quadratic terms from vibration that are awake: for a crystal atom, its three springs. */
  vibration: number;
  /** Terms the molecule has but that take no share at this temperature. */
  asleep: number;
  /** A gas has a γ; the crystal does not use one here. */
  gas: boolean;
}

export const DOF_CASES: readonly DofCase[] = [
  { id: "helium", translation: 3, rotation: 0, vibration: 0, asleep: 0, gas: true },
  { id: "nitrogen", translation: 3, rotation: 2, vibration: 0, asleep: 2, gas: true },
  { id: "hotNitrogen", translation: 3, rotation: 2, vibration: 2, asleep: 0, gas: true },
  { id: "crystal", translation: 3, rotation: 0, vibration: 3, asleep: 0, gas: false },
];

/** Number f of quadratic terms that hold ½kT each. */
export const activeTerms = (c: DofCase): number => c.translation + c.rotation + c.vibration;

/** A back-and-forth path at constant speed between −1 and 1; it starts at 0 going up. */
export function bounce(cycles: number): number {
  const p = (((cycles + 0.25) % 1) + 1) % 1;
  return p < 0.5 ? 4 * p - 1 : 3 - 4 * p;
}

// ---- FIG.19b: hydrogen against temperature ----

/** Vibrational temperature of H₂, K: the first step of its vibration, from the one table the site uses. */
export const HYDROGEN_THETA_VIB = GAMMA_GASES.hydrogen.vibrations[0];

/** Above this temperature more than about 1 % of the molecules are broken into atoms at 1 bar, K. */
export const HYDROGEN_BREAKUP_FROM = 2500;

export interface HeatShares {
  translation: number;
  rotation: number;
  vibration: number;
  /** C_V/R */
  total: number;
}

/** C_V/R of ordinary hydrogen gas split into its three parts. */
export function hydrogenShares(T: number): HeatShares {
  const total = cvOverR("hydrogen", T);
  const vibration = einsteinFactor(HYDROGEN_THETA_VIB, T);
  return { translation: 1.5, rotation: total - 1.5 - vibration, vibration, total };
}

/**
 * C_V/R of ordinary hydrogen as an ideal gas, from published tables, for
 * molecules that have not broken up. Up to 300 K: Woolley, Scott and
 * Brickwedde, J. Res. Natl. Bur. Stand. 41, 379 (1948), table for normal H₂,
 * C_P in calories with R = 1.98719. Above: NIST-JANAF table H-050, C_P in
 * J/(mol·K). One R is taken off to get C_V.
 */
export const HYDROGEN_TABLE: readonly { T: number; cv: number }[] = [
  ...(
    [
      [30, 4.968],
      [50, 4.978],
      [70, 5.061],
      [100, 5.393],
      [150, 6.067],
      [200, 6.518],
      [300, 6.894],
    ] as const
  ).map(([T, cal]) => ({ T, cv: cal / 1.98719 - 1 })),
  ...(
    [
      [500, 29.26],
      [1000, 30.205],
      [1500, 32.298],
      [2000, 34.28],
      [3000, 37.087],
    ] as const
  ).map(([T, joules]) => ({ T, cv: joules / 8.314462618 - 1 })),
];

/**
 * Rotational temperature of a molecule of two equal atoms, K: ħ²/(2 I k_B)
 * with I = m d²/2, for atoms of mass m (kg) a distance d (m) apart.
 */
export function rotationalTemperature(atomMass: number, bond: number): number {
  const inertia = (atomMass * bond * bond) / 2;
  return (H_BAR * H_BAR) / (2 * inertia * BOLTZMANN_CONSTANT);
}
