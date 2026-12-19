/**
 * Quantum § 05 · FIG.01 black-body radiation — pure functions, SI units.
 *
 * Planck's law in both forms, the two classical limits it joins (Rayleigh–Jeans
 * at long wavelength, Wien's 1896 formula at short wavelength), Wien's
 * displacement law, the Stefan–Boltzmann total and the mean energy of one
 * cavity mode. Constants come from lib/physics/constants.ts only
 * (docs/quantum/charter.md §3). Tested in tests/physics/quantum/blackbody.test.ts.
 *
 * Spectral radiance B is per steradian: B_λ in W·sr⁻¹·m⁻³ (per metre of
 * wavelength), B_ν in W·sr⁻¹·m⁻²·Hz⁻¹. The power leaving a black surface per
 * unit area is π times the integral of B (the exitance, σT⁴).
 */

import {
  BOLTZMANN_CONSTANT as K_B,
  PLANCK_CONSTANT as H,
  SPEED_OF_LIGHT as C,
  STEFAN_BOLTZMANN,
  WIEN_DISPLACEMENT,
} from "@/lib/physics/constants";

/**
 * Root of x = 5(1 − e⁻ˣ): the peak of B_λ sits where hc/(λkT) equals this.
 * b = hc/(k·X_PEAK_LAMBDA).
 */
export const X_PEAK_LAMBDA = 4.965114231744276;

/** Root of x = 3(1 − e⁻ˣ): the peak of B_ν sits where hν/kT equals this. */
export const X_PEAK_NU = 2.821439372122079;

/** The visible band used across the topic, nm (CIE convention, rounded). */
export const VISIBLE_NM: readonly [number, number] = [380, 750];

/** hc/(λkT), the photon energy at wavelength λ in units of kT. */
export function xOfLambda(lambdaM: number, T: number): number {
  return (H * C) / (lambdaM * K_B * T);
}

/** hν/kT. */
export function xOfNu(nuHz: number, T: number): number {
  return (H * nuHz) / (K_B * T);
}

/**
 * Planck's law per unit wavelength:
 * B_λ = (2hc²/λ⁵) · 1/(e^{hc/λkT} − 1), W·sr⁻¹·m⁻³.
 */
export function planckLambda(lambdaM: number, T: number): number {
  if (!(lambdaM > 0) || !(T > 0)) return 0;
  const x = xOfLambda(lambdaM, T);
  if (x > 700) return 0; // e^x overflows; the value is far below anything drawn
  return (2 * H * C * C) / lambdaM ** 5 / Math.expm1(x);
}

/** Planck's law per unit frequency: B_ν = (2hν³/c²) · 1/(e^{hν/kT} − 1). */
export function planckNu(nuHz: number, T: number): number {
  if (!(nuHz > 0) || !(T > 0)) return 0;
  const x = xOfNu(nuHz, T);
  if (x > 700) return 0;
  return ((2 * H * nuHz ** 3) / (C * C)) / Math.expm1(x);
}

/** Rayleigh–Jeans law per unit wavelength: B_λ = 2ckT/λ⁴ (diverges as λ → 0). */
export function rayleighJeansLambda(lambdaM: number, T: number): number {
  if (!(lambdaM > 0)) return Infinity;
  return (2 * C * K_B * T) / lambdaM ** 4;
}

/** Rayleigh–Jeans law per unit frequency: B_ν = 2ν²kT/c². */
export function rayleighJeansNu(nuHz: number, T: number): number {
  return (2 * nuHz * nuHz * K_B * T) / (C * C);
}

/** Wien's 1896 approximation: B_λ = (2hc²/λ⁵) · e^{−hc/λkT} (too low at long λ). */
export function wienApproxLambda(lambdaM: number, T: number): number {
  if (!(lambdaM > 0) || !(T > 0)) return 0;
  const x = xOfLambda(lambdaM, T);
  if (x > 700) return 0;
  return ((2 * H * C * C) / lambdaM ** 5) * Math.exp(-x);
}

/** Wien's displacement law: wavelength of the peak of B_λ, λ_max = b/T, in metres. */
export function wienPeakLambda(T: number): number {
  return WIEN_DISPLACEMENT / T;
}

/** Frequency of the peak of B_ν, ν_max = 2.821·kT/h, in hertz. Not c/λ_max. */
export function wienPeakNu(T: number): number {
  return (X_PEAK_NU * K_B * T) / H;
}

/** Stefan–Boltzmann law: power radiated per unit area of a black surface, σT⁴, W/m². */
export function stefanBoltzmannExitance(T: number): number {
  return STEFAN_BOLTZMANN * T ** 4;
}

/** Radiation constant a = 4σ/c: total energy density u = aT⁴, J·m⁻³·K⁻⁴. */
export const RADIATION_CONSTANT = (4 * STEFAN_BOLTZMANN) / C;

/** Total energy density of black-body radiation, aT⁴, J/m³. */
export function energyDensityTotal(T: number): number {
  return RADIATION_CONSTANT * T ** 4;
}

/** Number of cavity modes per unit volume per unit frequency, 8πν²/c³ (both polarisations). */
export function modeDensity(nuHz: number): number {
  return (8 * Math.PI * nuHz * nuHz) / C ** 3;
}

/** Equipartition: every mode holds kT on average (½kT kinetic + ½kT potential), J. */
export function meanModeEnergyClassical(T: number): number {
  return K_B * T;
}

/** Planck's mean energy of an oscillator of frequency ν: hν/(e^{hν/kT} − 1), J. */
export function meanModeEnergyPlanck(nuHz: number, T: number): number {
  if (!(nuHz > 0)) return K_B * T; // the limit hν ≪ kT
  const x = xOfNu(nuHz, T);
  if (x > 700) return 0;
  return (H * nuHz) / Math.expm1(x);
}

/** Classical spectral energy density u_ν = (8πν²/c³)·kT, J·m⁻³·Hz⁻¹. */
export function energyDensityClassicalNu(nuHz: number, T: number): number {
  return modeDensity(nuHz) * meanModeEnergyClassical(T);
}

/** Planck spectral energy density u_ν = (8πν²/c³)·hν/(e^{hν/kT} − 1), J·m⁻³·Hz⁻¹. */
export function energyDensityPlanckNu(nuHz: number, T: number): number {
  return modeDensity(nuHz) * meanModeEnergyPlanck(nuHz, T);
}

/**
 * Classical energy density summed over all modes below ν_cut:
 * ∫₀^ν_cut (8πν²/c³) kT dν = 8πkT ν_cut³ / (3c³). Grows without limit.
 */
export function energyDensityClassicalBelow(nuCutHz: number, T: number): number {
  return (8 * Math.PI * K_B * T * nuCutHz ** 3) / (3 * C ** 3);
}

/** ∫ t³/(eᵗ − 1) dt from a to b (Simpson's rule; the integrand is smooth, → t² at 0). */
function planckIntegral(a: number, b: number): number {
  const lo = Math.max(0, a);
  const hi = Math.min(b, 80); // beyond t = 80 the integrand is below 10⁻²⁹
  if (!(hi > lo)) return 0;
  const n = 2000;
  const h = (hi - lo) / n;
  const f = (t: number) => (t === 0 ? 0 : (t * t * t) / Math.expm1(t));
  let s = f(lo) + f(hi);
  for (let i = 1; i < n; i++) s += f(lo + i * h) * (i % 2 === 0 ? 2 : 4);
  return (s * h) / 3;
}

/** ∫₀^∞ t³/(eᵗ − 1) dt = π⁴/15. */
const PLANCK_INTEGRAL_TOTAL = Math.PI ** 4 / 15;

/** Share of the total black-body energy carried by photons with hν/kT between x1 and x2. */
export function fractionBetweenX(x1: number, x2: number): number {
  return planckIntegral(Math.min(x1, x2), Math.max(x1, x2)) / PLANCK_INTEGRAL_TOTAL;
}

/** Planck energy density summed over all modes below ν_cut, J/m³ (tends to aT⁴). */
export function energyDensityPlanckBelow(nuCutHz: number, T: number): number {
  return energyDensityTotal(T) * fractionBetweenX(0, xOfNu(nuCutHz, T));
}

/** Share of the radiated power that falls between two wavelengths (metres). */
export function bandFraction(lambda1M: number, lambda2M: number, T: number): number {
  return fractionBetweenX(xOfLambda(lambda1M, T), xOfLambda(lambda2M, T));
}

/** Share of the radiated power in the visible band (380–750 nm). */
export function visibleFraction(T: number): number {
  return bandFraction(VISIBLE_NM[0] * 1e-9, VISIBLE_NM[1] * 1e-9, T);
}

/**
 * Number of photons per unit volume in black-body radiation:
 * n = 16π ζ(3) (kT/hc)³ ≈ 2.029 × 10⁷ T³ m⁻³.
 */
export function photonNumberDensity(T: number): number {
  const ZETA3 = 1.2020569031595942;
  return 16 * Math.PI * ZETA3 * ((K_B * T) / (H * C)) ** 3;
}
