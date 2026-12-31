/**
 * Bose–Einstein condensation of an ideal gas (FIG.31): in a box, in a harmonic
 * trap, and seen by a camera after the trap is switched off. React-free, SI
 * units. Occupations and nλ³ are in `distributions.ts` and `quantum-gases.ts`.
 * Mirrored on iOS.
 */
import { BOLTZMANN_CONSTANT as K_B, H_BAR, PLANCK_CONSTANT } from "@/lib/physics/constants";
import { RUBIDIUM } from "./cold-frontier";
import { thermalWavelength } from "./partition-function";

/** 1 + 1/2^(3/2) + 1/3^(3/2) + … : nλ³ at which a gas in a box condenses. */
export const ZETA_3_2 = 2.6123753486854883;
/** 1 + 1/2³ + 1/3³ + … : the same sum for a harmonic trap. */
export const ZETA_3 = 1.2020569031595942;

export const RUBIDIUM_MASS = RUBIDIUM.mass;

/**
 * An early trap at JILA: 40,000 rubidium atoms, levels about 9 nK apart
 * (Ensher et al. 1996, as given by Dalfovo et al., Rev. Mod. Phys. 71, 463,
 * section II.B). 9 nK is hf/k_B at 187 Hz.
 */
export const JILA_TRAP = { atoms: 40_000, frequency: 187 } as const;

// ── A gas in a box ─────────────────────────────────────────────────────────

/** Most atoms per m³ that all the states above the lowest can hold: 2.612/λ³. */
export function excitedCapacity(T: number, m: number = RUBIDIUM_MASS): number {
  return ZETA_3_2 / thermalWavelength(T, m) ** 3;
}

/** Temperature at which a gas of density n in a box starts to condense. */
export function boxCriticalTemperature(n: number, m: number = RUBIDIUM_MASS): number {
  return (PLANCK_CONSTANT ** 2 / (2 * Math.PI * m * K_B)) * (n / ZETA_3_2) ** (2 / 3);
}

/** Share of the atoms in the lowest state of a box: 1 − (T/T_c)^(3/2), or 0 above T_c. */
export function boxCondensateFraction(T: number, Tc: number): number {
  return T >= Tc ? 0 : 1 - (T / Tc) ** 1.5;
}

// ── A gas in a harmonic trap ───────────────────────────────────────────────

/** Distance between the levels of the trap as a temperature, hf/k_B. */
export const levelSpacing = (frequency: number) => (PLANCK_CONSTANT * frequency) / K_B;

/** k_BT_c = hf (N/1.202)^(1/3), for the geometric mean f of the three trap frequencies. */
export function trapCriticalTemperature(atoms: number, frequency: number): number {
  return levelSpacing(frequency) * (atoms / ZETA_3) ** (1 / 3);
}

/** Share of the atoms in the lowest state of a trap: 1 − (T/T_c)³, or 0 above T_c. */
export function trapCondensateFraction(T: number, Tc: number): number {
  return T >= Tc ? 0 : 1 - (T / Tc) ** 3;
}

const TERMS = 400;

/** Σ zᵏ/kˢ. Good to better than 10⁻⁵ for s ≥ 3 at every z from 0 to 1. */
export function boseSum(s: number, z: number): number {
  let sum = 0;
  let power = 1;
  for (let k = 1; k <= TERMS; k++) {
    power *= z;
    sum += power / k ** s;
  }
  return sum;
}

/** z = e^(μ/k_BT) of a trapped gas: 1 below T_c, and above it the root of g₃(z) = 1.202 (T_c/T)³. */
export function trapFugacity(T: number, Tc: number): number {
  if (T <= Tc) return 1;
  const target = ZETA_3 * (Tc / T) ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 50; i++) {
    const mid = (low + high) / 2;
    if (boseSum(3, mid) < target) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

// ── Time of flight ─────────────────────────────────────────────────────────

/** Rms speed of a thermal atom along one direction, √(k_BT/m). */
export const thermalSpeed = (T: number, m: number = RUBIDIUM_MASS) => Math.sqrt((K_B * T) / m);

/** Rms speed along one direction in the lowest state of the trap, √(ħω/2m). */
export const groundStateSpeed = (frequency: number, m: number = RUBIDIUM_MASS) =>
  Math.sqrt((H_BAR * 2 * Math.PI * frequency) / (2 * m));

/** Rms half-width after a flight of t seconds, of a cloud that had this rms speed in the trap. */
export function flightWidth(speed: number, frequency: number, t: number): number {
  return speed * Math.hypot(1 / (2 * Math.PI * frequency), t);
}

/** Temperature from the squares of two rms widths (m²) at two flight times (s). */
export function flightTemperature(width1: number, t1: number, width2: number, t2: number, m: number = RUBIDIUM_MASS): number {
  return (m * (width2 ** 2 - width1 ** 2)) / (K_B * (t2 ** 2 - t1 ** 2));
}

/** One Gaussian of the picture: its share of the atoms and its rms half-width, m. */
export interface CloudPart {
  share: number;
  width: number;
}

const PARTS = 40;

/**
 * The cloud as the camera sees it: the condensate, one Gaussian, and the
 * thermal atoms, whose Bose distribution is a sum of Gaussians of width σ/√k
 * holding zᵏ/k³ of them. `blur` is the rms blur of the camera, m. Ideal gas in
 * a trap that is equally stiff in every direction.
 */
export function cloudPicture(
  T: number,
  t: number,
  blur: number,
  trap: { atoms: number; frequency: number } = JILA_TRAP,
): { condensate: CloudPart; thermal: CloudPart[] } {
  const Tc = trapCriticalTemperature(trap.atoms, trap.frequency);
  const share = trapCondensateFraction(T, Tc);
  const z = trapFugacity(T, Tc);
  const thermalWidth = flightWidth(thermalSpeed(T), trap.frequency, t);
  const weights = Array.from({ length: PARTS }, (_, i) => z ** (i + 1) / (i + 1) ** 3);
  const total = weights.reduce((a, b) => a + b, 0);
  return {
    condensate: { share, width: Math.hypot(flightWidth(groundStateSpeed(trap.frequency), trap.frequency, t), blur) },
    thermal: weights.map((w, i) => ({
      share: ((1 - share) * w) / total,
      width: Math.hypot(thermalWidth / Math.sqrt(i + 1), blur),
    })),
  };
}

/** Share of the atoms per metre at x, summed over the other two directions. */
export const lineDensity = (parts: readonly CloudPart[], x: number) =>
  parts.reduce((sum, p) => sum + (p.share / (Math.sqrt(2 * Math.PI) * p.width)) * Math.exp(-0.5 * (x / p.width) ** 2), 0);

/** Share of the atoms per m² at distance r from the middle of the picture. */
export const columnDensity = (parts: readonly CloudPart[], r: number) =>
  parts.reduce((sum, p) => sum + (p.share / (2 * Math.PI * p.width ** 2)) * Math.exp(-0.5 * (r / p.width) ** 2), 0);

// ── Waves that overlap (FIG.31a) ───────────────────────────────────────────

/** Thermal wavelength, nλ³ and condensate share of rubidium with a mean distance d between atoms. */
export function overlapState(T: number, spacing: number) {
  const wavelength = thermalWavelength(T, RUBIDIUM_MASS);
  const n = spacing ** -3;
  const degeneracy = n * wavelength ** 3;
  const Tc = boxCriticalTemperature(n);
  return { wavelength, degeneracy, Tc, condensed: boxCondensateFraction(T, Tc) };
}
