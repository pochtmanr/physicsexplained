/**
 * Physical constants in SI units.
 * Source: CODATA 2022 (physics.nist.gov/cuu/Constants) and IAU 2012.
 */

/** Gravitational constant, m^3 kg^-1 s^-2 */
export const G_SI = 6.6743e-11;

/** Standard gravity at Earth's surface, m/s^2 */
export const g_SI = 9.80665;

/** One astronomical unit in meters (IAU 2012 definition) */
export const AU_M = 1.495978707e11;

/** One Julian year in seconds */
export const YEAR_S = 365.25 * 86400;

/** Standard gravitational parameter of the Sun, m^3/s^2 */
export const GM_SUN_SI = 1.32712440018e20;

/** Vacuum permittivity, F/m (CODATA 2022) */
export const EPSILON_0 = 8.8541878188e-12;

/** Coulomb's constant, k_e = 1 / (4π ε₀), N·m²/C² */
export const K_COULOMB = 1 / (4 * Math.PI * EPSILON_0);

/** Elementary charge, C (exact, SI 2019 redefinition) */
export const ELEMENTARY_CHARGE = 1.602176634e-19;

/** Vacuum permeability, H/m (CODATA 2022) */
export const MU_0 = 1.25663706127e-6;

/** Speed of light in vacuum, m/s (exact, SI 2019 redefinition) */
export const SPEED_OF_LIGHT = 2.99792458e8;

/** Bohr magneton, J/T (CODATA 2022) — used by magnetic-dipole topic */
export const BOHR_MAGNETON = 9.2740100657e-24;

/** Fine-structure constant α = e²/(4πε₀ ℏc) ≈ 1/137 (CODATA 2022, dimensionless) */
export const ALPHA_FINE = 7.2973525643e-3;

/** Planck constant, J·s (exact, SI 2019 redefinition) */
export const PLANCK_CONSTANT = 6.62607015e-34;

/** Reduced Planck constant ℏ = h/(2π), J·s */
export const H_BAR = PLANCK_CONSTANT / (2 * Math.PI);

/** Electron rest mass, kg (CODATA 2022) */
export const ELECTRON_MASS = 9.1093837139e-31;

// ── Quantum § 05 (docs/quantum/charter.md §3; CODATA 2022) ─────────────────

/** Boltzmann constant, J/K (exact, SI 2019 redefinition) */
export const BOLTZMANN_CONSTANT = 1.380649e-23;

/** One electronvolt in joules (exact: equals the elementary charge in coulombs) */
export const ELECTRON_VOLT = ELEMENTARY_CHARGE;

/** hc in eV·nm, the working value for photon energy ↔ wavelength (≈ 1239.84) */
export const HC_EV_NM = (PLANCK_CONSTANT * SPEED_OF_LIGHT) / ELEMENTARY_CHARGE * 1e9;

/** Rydberg constant R∞, m⁻¹ (CODATA 2022) */
export const RYDBERG_CONSTANT = 10973731.568157;

/** Rydberg energy R∞hc in eV (≈ 13.6057) */
export const RYDBERG_ENERGY_EV = (RYDBERG_CONSTANT * PLANCK_CONSTANT * SPEED_OF_LIGHT) / ELEMENTARY_CHARGE;

/** Bohr radius a₀, m (CODATA 2022) */
export const BOHR_RADIUS = 5.29177210544e-11;

/** Electron Compton wavelength λ_C = h/(m_e c), m (≈ 2.42631 × 10⁻¹² m) */
export const COMPTON_WAVELENGTH = PLANCK_CONSTANT / (ELECTRON_MASS * SPEED_OF_LIGHT);

/** Wien displacement constant b, m·K (exact from h, c, k_B) */
export const WIEN_DISPLACEMENT = 2.897771955e-3;

/** Stefan–Boltzmann constant σ, W m⁻² K⁻⁴ (exact from h, c, k_B) */
export const STEFAN_BOLTZMANN = 5.670374419e-8;

/** Proton rest mass, kg (CODATA 2022) — reduced-mass corrections in hydrogen */
export const PROTON_MASS = 1.67262192595e-27;

/** Atomic mass unit u (unified, = m(¹²C)/12), kg (CODATA 2022) */
export const ATOMIC_MASS_UNIT = 1.66053906892e-27;

// ── Classical mechanics § 01 (docs/classical-mechanics/charter.md §3) ──────

/** The Earth's rotation period relative to the stars (mean sidereal day), s */
export const SIDEREAL_DAY_S = 86164.0905;

/** The Earth's mean radius, m (IUGG R₁) */
export const EARTH_RADIUS_M = 6.3710088e6;

/** Standard gravitational parameter of the Earth, m^3/s^2 (WGS 84, atmosphere included) */
export const GM_EARTH_SI = 3.986004418e14;
