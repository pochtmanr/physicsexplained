/**
 * The Bohr atom and Rutherford scattering (Quantum § 05 · FIG.04).
 *
 * Pure functions, no React. Constants come from `lib/physics/constants.ts`
 * (CODATA 2022). Conventions, as in docs/quantum/charter.md:
 *   - energies in eV, wavelengths in nm;
 *   - `n` is the principal quantum number, `Z` the nuclear charge number;
 *   - a nucleus mass of `Infinity` gives the textbook Bohr model (R∞);
 *     pass `PROTON_MASS` for real hydrogen (reduced-mass correction);
 *   - "vacuum" wavelengths come straight from the energy difference; "air"
 *     wavelengths divide by the refractive index of standard air (Edlén 1966),
 *     which is how the visible lines are tabulated (NIST ASD).
 */

import {
  BOHR_RADIUS,
  ELECTRON_MASS,
  ELEMENTARY_CHARGE,
  HC_EV_NM,
  K_COULOMB,
  PROTON_MASS,
  RYDBERG_CONSTANT,
  RYDBERG_ENERGY_EV,
  SPEED_OF_LIGHT,
  ALPHA_FINE,
} from "@/lib/physics/constants";
import { wavelengthToRGB } from "@/lib/physics/electromagnetism/visible-color";

// ── Hydrogen-like levels ──────────────────────────────────────────────────

/** μ/m_e = 1 / (1 + m_e/M): the reduced-mass factor for a nucleus of mass M. */
export function reducedMassFactor(nucleusMassKg: number = Infinity): number {
  if (!Number.isFinite(nucleusMassKg)) return 1;
  return 1 / (1 + ELECTRON_MASS / nucleusMassKg);
}

/** Reduced-mass factor of hydrogen (¹H): ≈ 0.999456. */
export const HYDROGEN_MASS_FACTOR = reducedMassFactor(PROTON_MASS);

/**
 * Bohr energy of level n, in eV: E_n = −Z² · R∞hc · (μ/m_e) / n².
 * With the default infinite nuclear mass, E_1 = −13.6057 eV.
 */
export function bohrEnergyEv(n: number, Z = 1, nucleusMassKg: number = Infinity): number {
  return (-Z * Z * RYDBERG_ENERGY_EV * reducedMassFactor(nucleusMassKg)) / (n * n);
}

/** Hydrogen level with the proton's finite mass: E_1 = −13.5983 eV. */
export function hydrogenEnergyEv(n: number): number {
  return bohrEnergyEv(n, 1, PROTON_MASS);
}

/** Ionisation energy from level n, in eV (the energy to reach E = 0). */
export function ionisationEnergyEv(n: number, Z = 1, nucleusMassKg: number = Infinity): number {
  return -bohrEnergyEv(n, Z, nucleusMassKg);
}

/** Bohr orbit radius r_n = n² a₀ / Z, in metres (infinite nuclear mass). */
export function bohrRadiusM(n: number, Z = 1): number {
  return (n * n * BOHR_RADIUS) / Z;
}

/** Orbital speed in the Bohr model, v_n = Z α c / n, in m/s. */
export function bohrSpeed(n: number, Z = 1): number {
  return (Z * ALPHA_FINE * SPEED_OF_LIGHT) / n;
}

/** Orbital period T_n = 2π r_n / v_n, in seconds (T_1 ≈ 1.52 × 10⁻¹⁶ s). */
export function bohrPeriod(n: number, Z = 1): number {
  return (2 * Math.PI * bohrRadiusM(n, Z)) / bohrSpeed(n, Z);
}

/** Photon energy of the transition upper → lower, in eV (positive). */
export function transitionEnergyEv(
  nUpper: number,
  nLower: number,
  Z = 1,
  nucleusMassKg: number = Infinity,
): number {
  return bohrEnergyEv(nUpper, Z, nucleusMassKg) - bohrEnergyEv(nLower, Z, nucleusMassKg);
}

/** Vacuum wavelength of the transition upper → lower, in nm: λ = hc / ΔE. */
export function vacuumWavelengthNm(
  nUpper: number,
  nLower: number,
  Z = 1,
  nucleusMassKg: number = Infinity,
): number {
  return HC_EV_NM / transitionEnergyEv(nUpper, nLower, Z, nucleusMassKg);
}

/**
 * The Rydberg formula, 1/λ = Z² R (1/n_lower² − 1/n_upper²), in nm.
 * `rydberg` is in m⁻¹ and defaults to R∞; equivalent to `vacuumWavelengthNm`.
 */
export function rydbergWavelengthNm(
  nLower: number,
  nUpper: number,
  Z = 1,
  rydberg: number = RYDBERG_CONSTANT,
): number {
  const inv = Z * Z * rydberg * (1 / (nLower * nLower) - 1 / (nUpper * nUpper));
  return 1e9 / inv;
}

/** Rydberg constant for a nucleus of mass M, in m⁻¹ (R_H ≈ 10 967 758 m⁻¹). */
export function rydbergForMass(nucleusMassKg: number = Infinity): number {
  return RYDBERG_CONSTANT * reducedMassFactor(nucleusMassKg);
}

/** Short-wavelength limit of a series (n_upper → ∞), vacuum, in nm. */
export function seriesLimitNm(nLower: number, Z = 1, nucleusMassKg: number = Infinity): number {
  return HC_EV_NM / ionisationEnergyEv(nLower, Z, nucleusMassKg);
}

export type SeriesKey = "lyman" | "balmer" | "paschen" | "brackett" | "pfund" | "humphreys";
const SERIES: readonly SeriesKey[] = ["lyman", "balmer", "paschen", "brackett", "pfund", "humphreys"];

/** Name of the hydrogen series that ends on `nLower` (1 = Lyman, 2 = Balmer, …). */
export function seriesOf(nLower: number): SeriesKey {
  return SERIES[Math.min(Math.max(Math.round(nLower), 1), SERIES.length) - 1];
}

// ── Air wavelengths ───────────────────────────────────────────────────────

/** Below this vacuum wavelength lines are quoted in vacuum only (air absorbs). */
export const AIR_WAVELENGTH_MIN_NM = 200;

/**
 * Refractive index of standard dry air (15 °C, 101 325 Pa, 0.03 % CO₂) at a
 * vacuum wavelength, from B. Edlén, Metrologia 2, 71 (1966):
 *   (n − 1) × 10⁸ = 8342.13 + 2 406 030 / (130 − σ²) + 15 997 / (38.9 − σ²),
 * σ = 1/λ_vac in µm⁻¹. Valid from about 200 nm to 2 µm. The numbers are the
 * fit's coefficients, not physical constants.
 */
export function airRefractiveIndex(vacuumNm: number): number {
  const sigma = 1000 / vacuumNm; // µm⁻¹
  const s2 = sigma * sigma;
  return 1 + 1e-8 * (8342.13 + 2406030 / (130 - s2) + 15997 / (38.9 - s2));
}

/** Air wavelength for a vacuum wavelength, or null below 200 nm. */
export function airWavelengthNm(vacuumNm: number): number | null {
  if (vacuumNm < AIR_WAVELENGTH_MIN_NM) return null;
  return vacuumNm / airRefractiveIndex(vacuumNm);
}

/** Hydrogen line upper → lower as it is tabulated: air above 200 nm, vacuum below. */
export function hydrogenLine(nUpper: number, nLower: number) {
  const vacuum = vacuumWavelengthNm(nUpper, nLower, 1, PROTON_MASS);
  return {
    nUpper,
    nLower,
    series: seriesOf(nLower),
    energyEv: transitionEnergyEv(nUpper, nLower, 1, PROTON_MASS),
    vacuumNm: vacuum,
    airNm: airWavelengthNm(vacuum),
  };
}

export type HydrogenLine = ReturnType<typeof hydrogenLine>;

// ── Classical instability ─────────────────────────────────────────────────

/** Classical electron radius r_e = k e² / (m_e c²) ≈ 2.818 × 10⁻¹⁵ m. */
export function classicalElectronRadius(): number {
  return (K_COULOMB * ELEMENTARY_CHARGE * ELEMENTARY_CHARGE) / (ELECTRON_MASS * SPEED_OF_LIGHT ** 2);
}

/**
 * Time for a classical electron to spiral from radius r0 into the nucleus,
 * radiating by the Larmor formula on a slowly shrinking circular orbit:
 * t = r0³ / (4 r_e² c). From r0 = a₀ this is ≈ 1.56 × 10⁻¹¹ s.
 */
export function classicalCollapseTime(r0: number = BOHR_RADIUS): number {
  const re = classicalElectronRadius();
  return r0 ** 3 / (4 * re * re * SPEED_OF_LIGHT);
}

// ── Rutherford scattering ─────────────────────────────────────────────────

/** k e² in MeV·fm (≈ 1.44): the Coulomb energy of two unit charges 1 fm apart. */
export const COULOMB_MEV_FM =
  (K_COULOMB * ELEMENTARY_CHARGE * ELEMENTARY_CHARGE) / (ELEMENTARY_CHARGE * 1e6) * 1e15;

/** Nuclear charge of gold. */
export const GOLD_Z = 79;
/** Charge number of an alpha particle. */
export const ALPHA_Z = 2;
/**
 * Radius of the gold-197 nucleus, from the empirical R ≈ 1.2 fm · A^(1/3)
 * (Krane, Introductory Nuclear Physics, ch. 3): ≈ 7.0 fm.
 */
export const GOLD_RADIUS_FM = 1.2 * Math.cbrt(197);

/**
 * Head-on distance of closest approach, d = k z Z e² / K, in fm, for a
 * projectile of kinetic energy K (MeV). Gold and 7.7 MeV alphas: ≈ 29.5 fm.
 */
export function closestApproachHeadOnFm(kineticMeV: number, Z = GOLD_Z, z = ALPHA_Z): number {
  return (COULOMB_MEV_FM * z * Z) / kineticMeV;
}

/** Impact parameter that gives deflection θ (radians): b = (d/2) cot(θ/2). */
export function impactParameter(theta: number, d: number): number {
  return (d / 2) / Math.tan(theta / 2);
}

/** Deflection angle for impact parameter b: θ = 2 arctan(d / 2b), in radians. */
export function deflectionAngle(b: number, d: number): number {
  return 2 * Math.atan2(d, 2 * b);
}

/** Nearest the projectile comes, r_min = (d/2)(1 + √(1 + (2b/d)²)). */
export function minimumDistance(b: number, d: number): number {
  return (d / 2) * (1 + Math.sqrt(1 + ((2 * b) / d) ** 2));
}

/** Eccentricity of the repulsive Coulomb hyperbola, ε = √(1 + (2b/d)²) = 1/sin(θ/2). */
export function rutherfordEccentricity(b: number, d: number): number {
  return Math.sqrt(1 + ((2 * b) / d) ** 2);
}

/**
 * Position on the exact repulsive Coulomb orbit at time τ, with the nucleus at
 * the origin. Lengths are in units of d, time in units of d/v₀ (v₀ = speed far
 * away), τ = 0 at closest approach. The projectile arrives travelling along
 * +x at height y = b/d and is deflected towards +y.
 *
 * Landau & Lifshitz, Mechanics §15: r = a(ε cosh ξ + 1),
 * t = √(m a³/α)(ε sinh ξ + ξ), with a = d/2, which in these units is
 * τ = (ε sinh ξ + ξ)/2. The orbit is rotated from their frame so the incoming
 * asymptote runs along +x.
 */
export function rutherfordPosition(bOverD: number, tau: number): { x: number; y: number } {
  const b = Math.max(0, bOverD);
  const s = 2 * b; // √(ε² − 1)
  const eps = Math.sqrt(1 + s * s);
  const xi = solveRutherfordKepler(eps, tau);
  const x = 0.5 * (eps + Math.cosh(xi));
  const y = 0.5 * s * Math.sinh(xi);
  // cos α = 1/ε, sin α = s/ε, α = π/2 − θ/2.
  return { x: (-x + y * s) / eps, y: (x * s + y) / eps };
}

/** Solves 2τ = ε sinh ξ + ξ for ξ (Newton; the left side is monotonic). */
function solveRutherfordKepler(eps: number, tau: number): number {
  const target = 2 * tau;
  let xi = Math.asinh(target / (eps + 1));
  for (let i = 0; i < 50; i++) {
    const f = eps * Math.sinh(xi) + xi - target;
    const df = eps * Math.cosh(xi) + 1;
    const step = f / df;
    xi -= step;
    if (Math.abs(step) < 1e-12) break;
  }
  return xi;
}

// ── Colour of a line ──────────────────────────────────────────────────────

/** The visible band as the figures draw it, nm. Outside it lines are UV or IR. */
export const VISIBLE_MIN_NM = 380;
export const VISIBLE_MAX_NM = 750;

/**
 * CSS colour of a spectral line from `wavelengthToRGB` (charter §5.3), or null
 * outside the visible band, where figures draw a labelled neutral mark.
 */
export function visibleLineColor(nm: number): string | null {
  if (nm < VISIBLE_MIN_NM || nm > VISIBLE_MAX_NM) return null;
  const { r, g, b } = wavelengthToRGB(nm);
  return `rgb(${r},${g},${b})`;
}
