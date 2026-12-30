/**
 * Identical particles in a gas (FIG.24): counting arrangements, the Fermi sea
 * of a metal, and the degeneracy parameter nλ³. React-free, SI unless said.
 * The occupations themselves are in `distributions.ts`. Mirrored on iOS.
 */
import { ELECTRON_MASS, ELECTRON_VOLT, H_BAR, PLANCK_CONSTANT } from "@/lib/physics/constants";
import { K_B, fermiDiracOccupation } from "./distributions";
import { thermalWavelength } from "./partition-function";

// ── Counting (FIG.24a) ─────────────────────────────────────────────────────

/** How particles are counted: with names, or identical and of one of two kinds. */
export type CountingRule = "classical" | "bosons" | "fermions";

function binomial(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let out = 1;
  for (let i = 1; i <= k; i++) out = (out * (n - k + i)) / i;
  return Math.round(out);
}

/** Number of ways to put N particles into g states: gᴺ, C(N+g−1, N) or C(g, N). */
export function countArrangements(rule: CountingRule, particles: number, states: number): number {
  if (rule === "classical") return states ** particles;
  return rule === "bosons" ? binomial(particles + states - 1, particles) : binomial(states, particles);
}

/**
 * Every arrangement, each as the state of particle 0, 1, 2 … For identical
 * particles only the sorted list is kept, so no arrangement appears twice.
 */
export function listArrangements(rule: CountingRule, particles: number, states: number): number[][] {
  let rows: number[][] = [[]];
  for (let p = 0; p < particles; p++) {
    rows = rows.flatMap((row) => {
      const last = row[row.length - 1] ?? -1;
      const from = rule === "classical" || last < 0 ? 0 : rule === "bosons" ? last : last + 1;
      return Array.from({ length: states - from }, (_, i) => [...row, from + i]);
    });
  }
  return rows;
}

/** True when every particle is in the same state. */
export const allTogether = (row: readonly number[]) => row.every((s) => s === row[0]);

/** Share of the arrangements with every particle in one state, or null when there is no arrangement at all. */
export function togetherShare(rule: CountingRule, particles: number, states: number): number | null {
  const rows = listArrangements(rule, particles, states);
  return rows.length ? rows.filter(allTogether).length / rows.length : null;
}

// ── Free electrons in a metal (FIG.24c) ────────────────────────────────────

/** Fermi energy of a gas of spin-½ particles, (ħ²/2m)(3π²n)^⅔, in joules. */
export function fermiEnergy(n: number, m: number = ELECTRON_MASS): number {
  return ((H_BAR * H_BAR) / (2 * m)) * Math.pow(3 * Math.PI * Math.PI * n, 2 / 3);
}

/** Conduction-electron densities, 1/m³ (Ashcroft and Mermin, via HyperPhysics). */
export const METALS = {
  sodium: { symbol: "Na", n: 2.65e28 },
  copper: { symbol: "Cu", n: 8.47e28 },
  aluminium: { symbol: "Al", n: 18.1e28 },
} as const;
export type MetalId = keyof typeof METALS;

/** States per joule and cubic metre of free electrons, both spins, at energy E (J). Zero below E = 0. */
export function electronStates(E: number): number {
  if (E <= 0) return 0;
  return (Math.pow((2 * ELECTRON_MASS) / (H_BAR * H_BAR), 1.5) / (2 * Math.PI * Math.PI)) * Math.sqrt(E);
}

/** The same per electronvolt, in 10²⁸ states/(eV·m³), with E in eV. */
export const electronStatesPerEv = (eV: number) => (electronStates(eV * ELECTRON_VOLT) * ELECTRON_VOLT) / 1e28;

/** Half-width of the soft edge that is integrated numerically, in units of t. */
const EDGE = 40;
const STEPS = 400;

/**
 * ∫₀^∞ xᵖ f(x) dx for the reduced energy x = E/E_F at t = T/T_F and reduced
 * chemical potential mu. Below the soft edge f = 1 and the integral is exact;
 * the edge itself is done with Simpson's rule in s = √x.
 */
function fermiIntegral(p: number, mu: number, t: number, from = 0): number {
  const lo = Math.max(from, mu - EDGE * t, 0);
  const hi = Math.max(lo, mu + EDGE * t, EDGE * t);
  const full = lo > from ? (lo ** (p + 1) - from ** (p + 1)) / (p + 1) : 0;
  const a = Math.sqrt(lo);
  const h = (Math.sqrt(hi) - a) / STEPS;
  let sum = 0;
  for (let i = 0; i <= STEPS; i++) {
    const s = a + i * h;
    const weight = i === 0 || i === STEPS ? 1 : i % 2 ? 4 : 2;
    sum += weight * 2 * s ** (2 * p + 1) * fermiDiracOccupation((s * s - mu) / t);
  }
  return full + (sum * h) / 3;
}

/**
 * Chemical potential of an ideal Fermi gas at fixed density, in units of E_F,
 * at t = T/T_F: the value that keeps the number of particles right. 1 at t = 0,
 * falling as 1 − π²t²/12, zero near t = 0.99, negative above.
 */
export function fermiChemicalPotential(t: number): number {
  if (t <= 0) return 1;
  let lo = -20 * t - 1;
  let hi = 1.0001;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (fermiIntegral(0.5, mid, t) < 2 / 3) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Share of the particles with more energy than E_F at t = T/T_F (≈ 1.04 t when cold). */
export function shareAboveFermiEnergy(t: number, mu = fermiChemicalPotential(t)): number {
  return t <= 0 ? 0 : 1.5 * fermiIntegral(0.5, mu, t, 1);
}

/** Mean energy per particle in units of E_F: 3/5 at t = 0. */
export function meanFermiEnergy(t: number): number {
  return t <= 0 ? 0.6 : 1.5 * fermiIntegral(1.5, fermiChemicalPotential(t), t);
}

/** Heat capacity at constant volume per particle, in units of k_B: 0 when cold, 3/2 when hot. */
export function fermiHeatCapacity(t: number): number {
  if (t <= 0) return 0;
  const d = t * 0.02;
  return (meanFermiEnergy(t + d) - meanFermiEnergy(t - d)) / (2 * d);
}

/** Its low-temperature law, (π²/2) t. */
export const linearFermiHeatCapacity = (t: number) => (Math.PI * Math.PI * t) / 2;

// ── Degeneracy (FIG.24d) ───────────────────────────────────────────────────

/** Particles per cube of one thermal wavelength, nλ³. Small: Maxwell–Boltzmann holds. */
export function degeneracyParameter(n: number, T: number, m: number): number {
  return n * thermalWavelength(T, m) ** 3;
}

/** Temperature at which nλ³ = 1: h²n^⅔/(2πmk_B). */
export function degeneracyTemperature(n: number, m: number): number {
  return (PLANCK_CONSTANT * PLANCK_CONSTANT * Math.pow(n, 2 / 3)) / (2 * Math.PI * m * K_B);
}

const ATOMIC_MASS = 1.66053906892e-27;

/**
 * Six gases on the map: number density (1/m³), temperature (K), mass (kg).
 *  - air: nitrogen at 300 K and 1 atm, n = P/k_BT.
 *  - copper: conduction electrons at 300 K.
 *  - helium: liquid helium-4 at its boiling point, 125 kg/m³, 4.22 K.
 *  - rubidium: the cloud in which the first condensate appeared, 2.6 × 10¹² cm⁻³
 *    at 170 nK (Anderson et al., Science 269, 198, 1995; they give nλ³ = 0.3).
 *  - whiteDwarf: electrons at 10⁹ kg/m³ (two nucleons per electron), 10⁷ K.
 *  - sun: electrons at the centre, 1.5 × 10⁵ kg/m³, 1.5 × 10⁷ K. For a mixture of
 *    hydrogen (mass share about 1/3) and helium, n = (ρ/m_u)(1 + X)/2.
 */
export const GASES = {
  air: { kind: "bosons", n: 101325 / (K_B * 300), T: 300, m: 28.0134 * ATOMIC_MASS },
  copper: { kind: "fermions", n: METALS.copper.n, T: 300, m: ELECTRON_MASS },
  helium: { kind: "bosons", n: 125 / (4.002602 * ATOMIC_MASS), T: 4.22, m: 4.002602 * ATOMIC_MASS },
  rubidium: { kind: "bosons", n: 2.6e18, T: 170e-9, m: 86.90918 * ATOMIC_MASS },
  whiteDwarf: { kind: "fermions", n: 1e9 / (2 * ATOMIC_MASS), T: 1e7, m: ELECTRON_MASS },
  sun: { kind: "fermions", n: (1.5e5 / ATOMIC_MASS) * (2 / 3), T: 1.5e7, m: ELECTRON_MASS },
} as const satisfies Record<string, { kind: "bosons" | "fermions"; n: number; T: number; m: number }>;
export type GasId = keyof typeof GASES;
