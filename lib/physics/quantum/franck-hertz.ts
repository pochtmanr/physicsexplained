/**
 * The Franck–Hertz experiment: mercury levels, the photon a level emits, the
 * positions of the current dips and a collector-current model.
 *
 * Sources
 * - Level energies: NIST Atomic Spectra Database, Hg I energy levels
 *   (Kramida, Ralchenko, Reader & NIST ASD Team), in cm⁻¹ above the ground
 *   state 6s² ¹S₀. The resonance line 6s6p ³P₁ → 6s² ¹S₀ is listed by NIST at
 *   253.652 nm in air (253.728 nm in vacuum).
 * - Dip spacing that grows with order: G. Rapior, K. Sengstock & V. Baev,
 *   "New features of the Franck–Hertz experiment", Am. J. Phys. 74, 423 (2006).
 *   After reaching the excitation energy E_a an electron runs on for about one
 *   mean free path λ before it collides, gaining δ_n = n(λ/L)E_a more, so the
 *   n-th dip needs E_n = n(E_a + δ_n) and the spacing is
 *   ΔE(n) = [1 + (λ/L)(2n − 1)] E_a (their Eqs. 1–3, valid for λ ≪ L).
 * - Original paper: J. Franck & G. Hertz, Verh. Dtsch. Phys. Ges. 16, 457 (1914).
 *
 * Energies are in eV, voltages in V, wavelengths in nm. No React here.
 */

import {
  ELECTRON_MASS,
  ELEMENTARY_CHARGE,
  HC_EV_NM,
  PROTON_MASS,
  RYDBERG_ENERGY_EV,
} from "@/lib/physics/constants";

/** hc in eV·cm: converts a level in cm⁻¹ to eV. */
const HC_EV_CM = HC_EV_NM * 1e-7;

export type HgLevelId = "6s2-1S0" | "6s6p-3P0" | "6s6p-3P1" | "6s6p-3P2" | "6s6p-1P1" | "ionisation";

export interface HgLevel {
  id: HgLevelId;
  /** Spectroscopic label, e.g. "6³P₁". */
  label: string;
  /** Configuration, e.g. "6s6p". */
  configuration: string;
  /** Energy above the ground state, cm⁻¹ (NIST ASD). */
  wavenumber: number;
  /**
   * How the level returns to the ground state by one photon:
   * "ground", "resonance" (strong, allowed), "metastable" (one-photon decay
   * to the ground state forbidden), or "limit" for the ionisation limit.
   */
  kind: "ground" | "resonance" | "metastable" | "limit";
}

/** Lowest levels of neutral mercury, NIST ASD (Hg I), cm⁻¹. */
export const HG_LEVELS: readonly HgLevel[] = [
  { id: "6s2-1S0", label: "6¹S₀", configuration: "6s²", wavenumber: 0, kind: "ground" },
  { id: "6s6p-3P0", label: "6³P₀", configuration: "6s6p", wavenumber: 37644.982, kind: "metastable" },
  { id: "6s6p-3P1", label: "6³P₁", configuration: "6s6p", wavenumber: 39412.237, kind: "resonance" },
  { id: "6s6p-3P2", label: "6³P₂", configuration: "6s6p", wavenumber: 44042.909, kind: "metastable" },
  { id: "6s6p-1P1", label: "6¹P₁", configuration: "6s6p", wavenumber: 54068.6829, kind: "resonance" },
  { id: "ionisation", label: "Hg⁺", configuration: "limit", wavenumber: 84184.15, kind: "limit" },
];

/** Air wavelength of the 6³P₁ → 6¹S₀ line as listed by NIST, nm. */
export const HG_RESONANCE_AIR_NM = 253.652;

/** Energy of a level in cm⁻¹ above the ground state, in eV. */
export function wavenumberToEv(wavenumber: number): number {
  return wavenumber * HC_EV_CM;
}

export function hgLevel(id: HgLevelId): HgLevel {
  const level = HG_LEVELS.find((l) => l.id === id);
  if (!level) throw new Error(`unknown Hg level ${id}`);
  return level;
}

/** Energy of a mercury level above the ground state, eV. */
export function hgLevelEv(id: HgLevelId): number {
  return wavenumberToEv(hgLevel(id).wavenumber);
}

/** The resonance-level energy the dips are usually compared with (≈ 4.886 eV). */
export const HG_RESONANCE_EV = wavenumberToEv(39412.237);
/** The lowest excited level, metastable 6³P₀ (≈ 4.667 eV). */
export const HG_LOWEST_EV = wavenumberToEv(37644.982);
/** Ionisation energy of mercury (≈ 10.44 eV). */
export const HG_IONISATION_EV = wavenumberToEv(84184.15);

/** Vacuum wavelength (nm) of a photon carrying energy `energyEv`: λ = hc/E. */
export function photonWavelengthNm(energyEv: number): number {
  if (!(energyEv > 0)) throw new RangeError("photon energy must be positive");
  return HC_EV_NM / energyEv;
}

/** Photon energy (eV) for a vacuum wavelength in nm. */
export function photonEnergyEv(wavelengthNm: number): number {
  if (!(wavelengthNm > 0)) throw new RangeError("wavelength must be positive");
  return HC_EV_NM / wavelengthNm;
}

/**
 * Refractive index of standard dry air (15 °C, 101 325 Pa) at a vacuum
 * wavelength in nm: Edlén (1966) dispersion formula, the form NIST uses
 * to convert vacuum to air wavelengths.
 */
export function airRefractiveIndex(vacuumNm: number): number {
  const s2 = (1000 / vacuumNm) ** 2; // σ², µm⁻²
  return 1 + 8.34213e-5 + 2.406030e-2 / (130 - s2) + 1.5997e-4 / (38.9 - s2);
}

/** Air wavelength (nm) for a vacuum wavelength (nm). */
export function vacuumToAirNm(vacuumNm: number): number {
  return vacuumNm / airRefractiveIndex(vacuumNm);
}

/** Speed (m/s) of an electron with kinetic energy `energyEv` (non-relativistic: fine below keV). */
export function electronSpeed(energyEv: number): number {
  if (energyEv < 0) throw new RangeError("kinetic energy cannot be negative");
  return Math.sqrt((2 * energyEv * ELEMENTARY_CHARGE) / ELECTRON_MASS);
}

/**
 * Hydrogen excitation energy from the ground state to level n, eV, with the
 * reduced-mass correction: R_H·(1 − 1/n²). n = ∞ gives the ionisation energy.
 */
export function hydrogenExcitationEv(n: number): number {
  const reduced = 1 / (1 + ELECTRON_MASS / PROTON_MASS);
  const rH = RYDBERG_ENERGY_EV * reduced;
  return Number.isFinite(n) ? rH * (1 - 1 / (n * n)) : rH;
}

// ── Dip positions ──────────────────────────────────────────────────────────

export interface DipParams {
  /** Excitation energy E_a, eV. */
  excitationEv: number;
  /** Mean free path over the accelerating gap, λ/L (dimensionless, ≪ 1). */
  mfpRatio: number;
  /** Contact potential between cathode and grid, V: shifts every dip by the same amount. */
  contactV: number;
}

/**
 * Energy an electron must gain for n inelastic collisions in the gap,
 * Rapior et al. Eqs. (1)–(2): E_n = n(E_a + δ_n), δ_n = n(λ/L)E_a.
 */
export function dipEnergyEv(n: number, excitationEv: number, mfpRatio: number): number {
  return n * excitationEv * (1 + n * mfpRatio);
}

/**
 * Accelerating voltage of the n-th current dip, V: the energy E_n plus the
 * contact potential (the applied voltage must first make up the contact
 * potential before the electrons gain anything).
 */
export function dipVoltage(n: number, p: DipParams): number {
  return dipEnergyEv(n, p.excitationEv, p.mfpRatio) + p.contactV;
}

/**
 * Spacing between dip n−1 and dip n, V: ΔE(n) = [1 + (λ/L)(2n − 1)] E_a
 * (Rapior et al. Eq. 3). The contact potential cancels in a difference.
 */
export function dipSpacing(n: number, excitationEv: number, mfpRatio: number): number {
  return (1 + mfpRatio * (2 * n - 1)) * excitationEv;
}

/**
 * Number of dips at or below an applied voltage: the largest n with
 * dipVoltage(n) ≤ U.
 */
export function dipsBelow(appliedV: number, p: DipParams): number {
  let n = 0;
  while (n < 1000 && dipVoltage(n + 1, p) <= appliedV) n++;
  return n;
}

/**
 * Excitation energy and λ/L recovered from a list of measured spacings
 * ΔE(n) (n = 2, 3, …) by a least-squares line ΔE = a + b·n, as in Rapior
 * et al.: E_a = ΔE(n = ½) (their Eq. 4) and λ/L = b / (2E_a) (Eq. 5).
 */
export function fitSpacings(spacings: readonly { n: number; dV: number }[]): {
  excitationEv: number;
  mfpRatio: number;
} {
  const m = spacings.length;
  if (m < 2) throw new RangeError("need at least two spacings");
  const sx = spacings.reduce((s, p) => s + p.n, 0);
  const sy = spacings.reduce((s, p) => s + p.dV, 0);
  const sxx = spacings.reduce((s, p) => s + p.n * p.n, 0);
  const sxy = spacings.reduce((s, p) => s + p.n * p.dV, 0);
  const b = (m * sxy - sx * sy) / (m * sxx - sx * sx);
  const a = (sy - b * sx) / m;
  const excitationEv = a + b / 2;
  return { excitationEv, mfpRatio: b / (2 * excitationEv) };
}

// ── Collector current ──────────────────────────────────────────────────────

export interface CurrentParams extends DipParams {
  /** Retarding voltage between grid and collector, V. */
  retardingV: number;
  /**
   * Spread (standard deviation, eV) of the electrons' starting energy: the hot
   * cathode plus field non-uniformity. Sets how sharp the dips are.
   */
  spreadEv: number;
}

export const DEFAULT_CURRENT_PARAMS: CurrentParams = {
  excitationEv: HG_RESONANCE_EV,
  // λ/L ≈ 0.003 roughly reproduces the spacings Rapior et al. measured at 170 °C
  // (4.78 V between dips 4–5, 5.03 V between dips 11–12; the model gives 4.80
  // and 4.99 V with E_a = 4.67 eV).
  mfpRatio: 0.003,
  contactV: 2,
  retardingV: 1.5,
  spreadEv: 0.25,
};

/** Small deterministic generator (mulberry32), so every curve is reproducible. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One model electron: its starting energy and free paths, all fixed in advance. */
export interface ModelElectron {
  /** Starting kinetic energy, eV (≥ 0). */
  startEv: number;
  /** Free paths after each threshold crossing, in units of the mean free path λ. */
  paths: readonly number[];
}

const MAX_COLLISIONS = 12;

/** A fixed ensemble of electrons (common random numbers across voltages). */
export function makeEnsemble(count: number, spreadEv: number, seed = 1914): ModelElectron[] {
  const rnd = seededRandom(seed);
  const out: ModelElectron[] = [];
  for (let i = 0; i < count; i++) {
    // Box–Muller for the starting energy, folded to be non-negative.
    const u1 = Math.max(rnd(), 1e-12);
    const u2 = rnd();
    const g = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const paths: number[] = [];
    for (let k = 0; k < MAX_COLLISIONS; k++) paths.push(-Math.log(Math.max(rnd(), 1e-12)));
    out.push({ startEv: Math.abs(g) * spreadEv, paths });
  }
  return out;
}

export interface ElectronRun {
  /** Kinetic energy on reaching the grid, eV. */
  finalEv: number;
  /** Positions (fraction of the gap, 0–1) of each inelastic collision. */
  collisions: number[];
}

/**
 * Follow one electron across a uniform gap of length L (positions as a
 * fraction of L) with accelerating energy `gainEv` = e·(U − U_c).
 *
 * Model (Rapior et al.): elastic collisions cost nothing (an electron loses a
 * fraction 2m/M ≈ 5 × 10⁻⁶ of its energy in each); once the electron has
 * the excitation energy it runs on a free path s (exponential, mean λ) and
 * then collides inelastically, which leaves it with almost no energy, the
 * excess going into higher levels. If the grid comes first, it keeps its
 * energy.
 */
export function runElectron(
  e: ModelElectron,
  gainEv: number,
  excitationEv: number,
  mfpRatio: number,
): ElectronRun {
  const collisions: number[] = [];
  if (gainEv <= 0) return { finalEv: e.startEv, collisions };
  let x = 0; // position of the last restart
  let start = e.startEv; // energy at the last restart
  for (let k = 0; k < e.paths.length; k++) {
    const toThreshold = Math.max(0, (excitationEv - start) / gainEv);
    const hit = x + toThreshold + e.paths[k] * mfpRatio;
    if (hit >= 1) break;
    collisions.push(hit);
    x = hit;
    start = 0;
  }
  return { finalEv: start + gainEv * (1 - x), collisions };
}

/**
 * Collector current (arbitrary units) at applied voltage U: the fraction of
 * the ensemble that reaches the grid with more than e·U_r, times a rising
 * envelope (U − U_c)^{3/2} standing in for space-charge-limited emission
 * (Child's law). The envelope is schematic; the dips are the model.
 */
export function collectorCurrent(
  appliedV: number,
  p: CurrentParams,
  ensemble: readonly ModelElectron[],
): number {
  const gain = appliedV - p.contactV;
  if (gain <= 0) return 0;
  return collectedFraction(appliedV, p, ensemble) * gain ** 1.5;
}

/** Fraction (0–1) of the ensemble that gets over the retarding voltage to the collector. */
export function collectedFraction(
  appliedV: number,
  p: CurrentParams,
  ensemble: readonly ModelElectron[],
): number {
  const gain = appliedV - p.contactV;
  if (ensemble.length === 0) return 0;
  let passed = 0;
  for (const e of ensemble) {
    if (runElectron(e, Math.max(gain, 0), p.excitationEv, p.mfpRatio).finalEv > p.retardingV) passed++;
  }
  return passed / ensemble.length;
}

/**
 * Inelastic collisions an electron makes in the gap if every free path after
 * the threshold is exactly one mean free path: the number of collision zones
 * that fit between cathode and grid.
 */
export function collisionZones(gainEv: number, excitationEv: number, mfpRatio: number): number {
  const typical: ModelElectron = { startEv: 0, paths: new Array(MAX_COLLISIONS).fill(1) };
  return runElectron(typical, gainEv, excitationEv, mfpRatio).collisions.length;
}

// ── Motion through the tube (for animation) ───────────────────────────────

/** A stretch of uniformly accelerated motion. Units: gap lengths, model time. */
export interface MotionSegment {
  t0: number;
  t1: number;
  x0: number;
  v0: number;
  a: number;
}

export interface Trajectory {
  segments: MotionSegment[];
  /** Model times and positions of the inelastic collisions. */
  collisions: { t: number; x: number }[];
  /** Collected at the collector, or turned back by the retarding field to the grid. */
  fate: "collected" | "returned";
  /** Model time at which the electron leaves the picture. */
  end: number;
}

/** Time to cover distance d from speed v0 at acceleration a (d ≥ 0, a ≥ 0). */
function timeToCover(d: number, v0: number, a: number): number {
  if (d <= 0) return 0;
  if (a <= 1e-12) return v0 > 0 ? d / v0 : Infinity;
  return (-v0 + Math.sqrt(v0 * v0 + 2 * a * d)) / a;
}

/**
 * The path of one electron through the tube, in model units chosen so that
 * kinetic energy in eV is ½v² (mass 1) and the cathode–grid gap has length 1:
 * in the gap the acceleration equals `gainEv`, beyond the grid (a further
 * `retardLength`) the deceleration is `retardV / retardLength`. Same collision
 * rule as `runElectron`. Only the shape of the motion is meaningful, not the
 * time scale (real transit times are tens of nanoseconds).
 */
export function electronTrajectory(
  e: ModelElectron,
  gainEv: number,
  retardV: number,
  excitationEv: number,
  mfpRatio: number,
  retardLength: number,
): Trajectory {
  const segments: MotionSegment[] = [];
  const collisions: { t: number; x: number }[] = [];
  const run = runElectron(e, Math.max(gainEv, 0), excitationEv, mfpRatio);
  const a = Math.max(gainEv, 0);
  let t = 0;
  let x = 0;
  let v = Math.sqrt(2 * e.startEv);
  for (const hit of run.collisions) {
    const dt = timeToCover(hit - x, v, a);
    segments.push({ t0: t, t1: t + dt, x0: x, v0: v, a });
    t += dt;
    x = hit;
    v = 0;
    collisions.push({ t, x });
  }
  const dtGrid = timeToCover(1 - x, v, a);
  if (!Number.isFinite(dtGrid)) {
    return { segments, collisions, fate: "returned", end: t };
  }
  segments.push({ t0: t, t1: t + dtGrid, x0: x, v0: v, a });
  t += dtGrid;
  const vGrid = Math.sqrt(2 * Math.max(run.finalEv, 0));
  const decel = retardLength > 0 ? retardV / retardLength : 0;
  if (run.finalEv > retardV) {
    const dt =
      decel > 0
        ? (vGrid - Math.sqrt(Math.max(vGrid * vGrid - 2 * decel * retardLength, 0))) / decel
        : retardLength / Math.max(vGrid, 1e-9);
    segments.push({ t0: t, t1: t + dt, x0: 1, v0: vGrid, a: -decel });
    return { segments, collisions, fate: "collected", end: t + dt };
  }
  // Turned back: out to the turning point and back to the grid.
  const dt = decel > 0 ? (2 * vGrid) / decel : 0;
  segments.push({ t0: t, t1: t + dt, x0: 1, v0: vGrid, a: -decel });
  return { segments, collisions, fate: "returned", end: t + dt };
}

/** Position (gap lengths) on a trajectory at model time t, or null once it has left. */
export function positionAt(traj: Trajectory, t: number): number | null {
  if (t < 0 || t > traj.end) return null;
  for (const s of traj.segments) {
    if (t <= s.t1) {
      const dt = t - s.t0;
      return s.x0 + s.v0 * dt + 0.5 * s.a * dt * dt;
    }
  }
  return null;
}

export interface CurvePoint {
  v: number;
  i: number;
}

/** Sample the current from 0 to `maxV` in `steps` intervals. */
export function currentCurve(
  p: CurrentParams,
  maxV: number,
  steps: number,
  ensemble: readonly ModelElectron[],
): CurvePoint[] {
  const out: CurvePoint[] = [];
  for (let k = 0; k <= steps; k++) {
    const v = (k / steps) * maxV;
    out.push({ v, i: collectorCurrent(v, p, ensemble) });
  }
  return out;
}

/**
 * The dips of a sampled curve, found the way one reads a recorder trace: a
 * minimum counts once the current has fallen from a maximum and then risen
 * again by more than `minDepth` of that maximum (hysteresis, so sampling
 * noise and flat bottoms give one dip, not several). A flat bottom is
 * reported at its middle.
 */
export function findDips(curve: readonly CurvePoint[], minDepth = 0.1): CurvePoint[] {
  const dips: CurvePoint[] = [];
  let peak = -Infinity;
  let falling = false;
  let lowK = 0;
  let lowEndK = 0;
  for (let k = 0; k < curve.length; k++) {
    const { i } = curve[k];
    if (!falling) {
      if (i > peak) peak = i;
      else if (peak > 0 && i < peak * (1 - minDepth)) {
        falling = true;
        lowK = lowEndK = k;
      }
    } else {
      const low = curve[lowK].i;
      if (i < low) lowK = lowEndK = k;
      else if (i === low) lowEndK = k;
      else if (i > low + peak * minDepth) {
        dips.push(curve[Math.round((lowK + lowEndK) / 2)]);
        falling = false;
        peak = i;
      }
    }
  }
  return dips;
}

/** Electron kinetic energy left after n inelastic collisions, eV. */
export function energyAfterCollisions(gainedEv: number, n: number, excitationEv: number): number {
  return gainedEv - n * excitationEv;
}
