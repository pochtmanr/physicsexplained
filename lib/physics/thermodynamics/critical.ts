/**
 * FIG.23 CRITICAL PHENOMENA AND UNIVERSALITY — pure-TS helpers.
 *
 * At the critical point a coexistence curve does not cross a boundary; it
 * *ends*. Approaching it, every thermodynamic quantity that can diverge, does —
 * and it does so as a power law in the reduced temperature
 *
 *     t = (T − T_c)/T_c
 *
 * The remarkable fact, and the reason this module exists, is that the exponents
 * in those power laws are not properties of the substance. Argon, xenon, water
 * and a 3D Ising ferromagnet — systems with nothing microscopic in common —
 * share one set of numbers. Only the dimensionality and the symmetry of the
 * order parameter matter. That is **universality**, and it is what Wilson's
 * renormalisation group explains.
 *
 * Three things live here:
 *
 * 1. **Exponent sets** — mean-field (Landau/van der Waals), exactly-solved 2D
 *    Ising (Onsager), and the measured/computed 3D Ising values, along with the
 *    scaling relations (Rushbrooke, Widom, Fisher, Josephson) that tie them
 *    together. Any correct set satisfies all four; mean-field theory satisfies
 *    them too, but with the wrong numbers in 3D.
 *
 * 2. **The van der Waals critical point** — the first theory to predict a
 *    critical point at all (1873), and the origin of the law of corresponding
 *    states: written in reduced units, every van der Waals fluid is the *same*
 *    fluid. That is universality's first appearance, a century early, and with
 *    the wrong exponent (β = 1/2 rather than the measured 0.326).
 *
 * 3. **A toy RG flow** — a two-dimensional cartoon of Wilson's idea, with one
 *    relevant and one irrelevant direction around a critical fixed point.
 *
 * React-free, typed. Reduced/dimensionless units unless stated otherwise.
 */

// ── Exponent sets ───────────────────────────────────────────────────────────

/**
 * The standard critical exponents.
 *
 * - `alpha` — specific heat, C ~ |t|^−α
 * - `beta` — order parameter, (ρ_liq − ρ_gas) or m ~ (−t)^β for t < 0
 * - `gamma` — susceptibility/compressibility, χ ~ |t|^−γ
 * - `delta` — critical isotherm, m ~ h^{1/δ} at t = 0
 * - `nu` — correlation length, ξ ~ |t|^−ν
 * - `eta` — correlation-function decay at criticality, G(r) ~ r^{−(d−2+η)}
 */
export interface CriticalExponents {
  alpha: number;
  beta: number;
  gamma: number;
  delta: number;
  nu: number;
  eta: number;
}

/**
 * Mean-field (Landau, van der Waals, Curie–Weiss) exponents. Exact above four
 * dimensions and wrong below them — but the framework, not the numbers, is what
 * survived.
 */
export const MEAN_FIELD: CriticalExponents = {
  alpha: 0,
  beta: 0.5,
  gamma: 1,
  delta: 3,
  nu: 0.5,
  eta: 0,
};

/** The 2D Ising universality class — Onsager's exact values. */
export const ISING_2D: CriticalExponents = {
  alpha: 0, // logarithmic divergence
  beta: 0.125, // 1/8
  gamma: 1.75, // 7/4
  delta: 15,
  nu: 1,
  eta: 0.25, // 1/4
};

/**
 * The 3D Ising universality class — no exact solution, but pinned to several
 * decimal places by Monte Carlo and the conformal bootstrap. These are also the
 * exponents measured in the liquid–vapour transition of real fluids and in
 * binary-mixture demixing: the same numbers, from unrelated microscopics.
 */
export const ISING_3D: CriticalExponents = {
  alpha: 0.11,
  beta: 0.326,
  gamma: 1.237,
  delta: 4.789,
  nu: 0.63,
  eta: 0.036,
};

/** How well a set of exponents satisfies the four scaling relations. */
export interface ScalingResiduals {
  /** Rushbrooke: α + 2β + γ = 2. */
  rushbrooke: number;
  /** Widom: γ = β(δ − 1). */
  widom: number;
  /** Fisher: γ = ν(2 − η). */
  fisher: number;
  /** Josephson (hyperscaling): 2 − α = dν. */
  josephson: number;
}

/**
 * Residuals of the scaling relations — each should be ~0 for a consistent set.
 * Only two of the six exponents are independent; the relations fix the rest,
 * which is itself a prediction of the renormalisation group.
 *
 * @param e the exponent set
 * @param dimension spatial dimension d, used only by hyperscaling
 * @returns signed residuals (left side minus right side)
 */
export function scalingResiduals(
  e: CriticalExponents,
  dimension: number,
): ScalingResiduals {
  return {
    rushbrooke: e.alpha + 2 * e.beta + e.gamma - 2,
    widom: e.gamma - e.beta * (e.delta - 1),
    fisher: e.gamma - e.nu * (2 - e.eta),
    josephson: 2 - e.alpha - dimension * e.nu,
  };
}

// ── Power laws ──────────────────────────────────────────────────────────────

/**
 * Reduced temperature t = (T − T_c)/T_c — the natural distance from
 * criticality. Negative below T_c, zero at it, positive above.
 *
 * @throws RangeError for a non-positive critical temperature
 */
export function reducedTemperature(tempK: number, tcK: number): number {
  if (tcK <= 0) throw new RangeError("critical temperature must be positive");
  return (tempK - tcK) / tcK;
}

/**
 * The order parameter below T_c:
 *
 *     (ρ_liq − ρ_gas)/ρ_c = B · (−t)^β
 *
 * Zero at and above T_c — the two phases have merged and there is nothing left
 * to measure. `B` is a non-universal amplitude (it differs from fluid to fluid);
 * `beta` is universal (it does not). Separating those two facts is the whole
 * point of the topic.
 *
 * @param t reduced temperature (order parameter is 0 for t ≥ 0)
 * @param beta the exponent β
 * @param amplitude the non-universal amplitude B
 * @returns the reduced order parameter, dimensionless
 */
export function orderParameter(t: number, beta: number, amplitude = 1): number {
  if (t >= 0) return 0;
  return amplitude * Math.pow(-t, beta);
}

/**
 * A divergent response function, χ ~ Γ|t|^−γ — the compressibility of a fluid or
 * the magnetic susceptibility of a magnet. Diverges at t = 0, which by the
 * fluctuation–dissipation theorem (FIG.21) is exactly why the density
 * fluctuations run away and the fluid turns milky.
 *
 * @param t reduced temperature (must be non-zero)
 * @param gamma the exponent γ
 * @param amplitude the non-universal amplitude Γ
 * @throws RangeError at exactly t = 0, where the quantity is infinite
 */
export function susceptibility(t: number, gamma: number, amplitude = 1): number {
  if (t === 0) throw new RangeError("susceptibility diverges at t = 0");
  return amplitude * Math.pow(Math.abs(t), -gamma);
}

/**
 * The correlation length ξ ~ ξ₀|t|^−ν — the size of the largest correlated
 * blob. Its divergence is the physical heart of criticality: when ξ exceeds
 * every other length in the problem, the microscopic details can no longer
 * matter, and that is *why* universality holds.
 *
 * @param t reduced temperature (must be non-zero)
 * @param nu the exponent ν
 * @param xi0 the microscopic length scale ξ₀ (same units as the result)
 * @throws RangeError at exactly t = 0
 */
export function correlationLength(t: number, nu: number, xi0 = 1): number {
  if (t === 0) throw new RangeError("correlation length diverges at t = 0");
  return xi0 * Math.pow(Math.abs(t), -nu);
}

// ── The van der Waals critical point ────────────────────────────────────────

/** A critical point in the variables van der Waals theory predicts. */
export interface VdwCriticalPoint {
  /** Critical temperature, K. */
  tcK: number;
  /** Critical molar volume, m³/mol. */
  vcMolar: number;
  /** Critical pressure, Pa. */
  pcPa: number;
  /** Critical compressibility Z_c = P_cV_c/RT_c — universally 3/8 in this theory. */
  zc: number;
}

/** Molar gas constant, J/(mol·K). */
const R = 8.314462618;

/**
 * The critical point of a van der Waals fluid, from its two molecular
 * parameters. Setting ∂P/∂V = ∂²P/∂V² = 0 on the isotherm gives
 *
 *     T_c = 8a/(27Rb),   V_c = 3b,   P_c = a/(27b²)
 *
 * and hence Z_c = P_cV_c/RT_c = 3/8 for **every** fluid — the first universal
 * number in the history of the subject. Real fluids cluster around 0.29 rather
 * than 0.375, so the prediction is qualitatively right and quantitatively off,
 * which turns out to be the recurring verdict on mean-field theory.
 *
 * @param a attraction parameter, Pa·m⁶/mol²
 * @param b excluded-volume parameter, m³/mol
 * @throws RangeError for non-positive parameters
 */
export function vdwCriticalPoint(a: number, b: number): VdwCriticalPoint {
  if (a <= 0 || b <= 0) throw new RangeError("a and b must be positive");
  const tcK = (8 * a) / (27 * R * b);
  const vcMolar = 3 * b;
  const pcPa = a / (27 * b * b);
  return { tcK, vcMolar, pcPa, zc: (pcPa * vcMolar) / (R * tcK) };
}

/**
 * The van der Waals equation in reduced units — the **law of corresponding
 * states**:
 *
 *     (P_r + 3/V_r²)(3V_r − 1) = 8 T_r
 *
 * Every parameter has vanished. Measure a fluid in units of its own critical
 * point and all van der Waals fluids collapse onto one surface: argon and water
 * become the same substance. This is universality's first draft — obtained from
 * a wrong theory, and still pointing at something true.
 *
 * @param vr reduced volume V/V_c (must exceed 1/3, the hard-core limit)
 * @param tr reduced temperature T/T_c
 * @returns reduced pressure P/P_c
 * @throws RangeError inside the excluded volume
 */
export function vdwReducedPressure(vr: number, tr: number): number {
  if (vr <= 1 / 3) throw new RangeError("reduced volume must exceed 1/3");
  return (8 * tr) / (3 * vr - 1) - 3 / (vr * vr);
}

// ── Coexistence data (Guggenheim's collapse) ────────────────────────────────

/**
 * One fluid's critical coordinates. In 1945 Guggenheim plotted eight of these
 * against reduced temperature and found every one of them on a single curve —
 * the empirical discovery of universality, twenty-five years before anyone
 * could explain it.
 */
export interface CriticalFluid {
  name: string;
  /** Critical temperature, K. */
  tcK: number;
  /** Critical density, kg/m³. */
  rhoC: number;
}

/** The fluids of Guggenheim's 1945 coexistence-curve collapse. */
export const GUGGENHEIM_FLUIDS: readonly CriticalFluid[] = [
  { name: "Ne", tcK: 44.4, rhoC: 483 },
  { name: "Ar", tcK: 150.7, rhoC: 536 },
  { name: "Kr", tcK: 209.4, rhoC: 908 },
  { name: "Xe", tcK: 289.7, rhoC: 1110 },
  { name: "N₂", tcK: 126.2, rhoC: 313 },
  { name: "O₂", tcK: 154.6, rhoC: 436 },
  { name: "CO", tcK: 132.9, rhoC: 301 },
  { name: "CH₄", tcK: 190.6, rhoC: 162 },
];

/**
 * The reduced density gap (ρ_liq − ρ_gas)/ρ_c for a fluid at temperature T,
 * using the 3D-Ising exponent and a shared amplitude. Because the result is
 * reduced by ρ_c and t is reduced by T_c, *every* fluid returns the same number
 * at the same reduced temperature — which is what makes the collapse plot work.
 *
 * @param fluid the substance (only its T_c is used, via the reduction)
 * @param tempK temperature, K
 * @param beta exponent (default: the 3D Ising value)
 * @param amplitude shared non-universal amplitude
 * @returns the reduced gap; 0 at or above T_c
 */
export function reducedDensityGap(
  fluid: CriticalFluid,
  tempK: number,
  beta = ISING_3D.beta,
  amplitude = 3.4,
): number {
  return orderParameter(reducedTemperature(tempK, fluid.tcK), beta, amplitude);
}

// ── A toy renormalisation-group flow ────────────────────────────────────────

/** A point in the cartoon two-dimensional space of couplings. */
export interface CouplingPoint {
  /**
   * The **relevant** direction — think reduced temperature. Non-zero values grow
   * under coarse-graining and carry the system away to one of the two sinks.
   */
  t: number;
  /**
   * The **irrelevant** direction — think of every microscopic detail that
   * distinguishes argon from a lattice magnet. It shrinks under coarse-graining,
   * which is precisely why those details drop out of the critical behaviour.
   */
  u: number;
}

/** Eigenvalue of the relevant direction, λ₁ > 1: deviations grow. */
export const RG_RELEVANT_EIGENVALUE = 1.6;
/** Eigenvalue of the irrelevant direction, λ₂ < 1: deviations shrink. */
export const RG_IRRELEVANT_EIGENVALUE = 0.4;

/**
 * One coarse-graining step of the toy RG map, linearised about the fixed point
 * at the origin with a mild nonlinear coupling:
 *
 *     t' = λ₁ t + c·t·u
 *     u' = λ₂ u + d·t²
 *
 * The structure is the message, and it is faithful to the real thing:
 *
 * - The origin is a **fixed point** — a scale-invariant theory, which is what a
 *   system exactly at criticality is.
 * - Starting *on* the critical manifold (t = 0), any u decays to zero: all
 *   microscopic theories flow to the same fixed point. **That is universality.**
 * - Starting *off* it, |t| grows by λ₁ each step and the flow runs away to the
 *   ordered or disordered sink. Reaching criticality therefore requires tuning
 *   one parameter — the temperature — which is why critical points are found at
 *   a T_c rather than over a range.
 * - The exponents follow from λ₁ alone: ν = ln b / ln λ₁ for a rescaling factor
 *   b. Wilson's insight was that this eigenvalue, not the microscopic detail, is
 *   what experiment measures.
 *
 * @param p the current couplings
 * @returns the couplings after one coarse-graining, clamped to keep runaway
 *   trajectories finite for plotting
 */
export function rgStep(p: CouplingPoint): CouplingPoint {
  const c = 0.35;
  const d = 0.25;
  const t = RG_RELEVANT_EIGENVALUE * p.t + c * p.t * p.u;
  const u = RG_IRRELEVANT_EIGENVALUE * p.u + d * p.t * p.t;
  return { t: clamp(t, -4, 4), u: clamp(u, -4, 4) };
}

/**
 * Iterate {@link rgStep} into a trajectory, starting from a microscopic theory.
 *
 * @param start the bare couplings of some microscopic model
 * @param steps how many coarse-grainings to apply
 * @returns the trajectory including the starting point
 */
export function rgTrajectory(
  start: CouplingPoint,
  steps: number,
): CouplingPoint[] {
  if (steps < 0) throw new RangeError("steps must be non-negative");
  const out: CouplingPoint[] = [start];
  let p = start;
  for (let i = 0; i < steps; i++) {
    p = rgStep(p);
    out.push(p);
  }
  return out;
}

/**
 * Where a trajectory ends up: the critical fixed point (only for theories tuned
 * onto the critical manifold), or one of the two sinks.
 */
export type RgDestination = "critical-fixed-point" | "ordered" | "disordered";

/**
 * Classify where a starting theory flows. The `t = 0` plane is the critical
 * manifold; anything on it reaches the fixed point, anything off it is swept to
 * a sink by the relevant eigenvalue.
 *
 * @param start the bare couplings
 * @param steps iterations to run before judging
 */
export function rgDestination(start: CouplingPoint, steps = 40): RgDestination {
  const end = rgTrajectory(start, steps)[steps];
  if (Math.abs(end.t) < 1e-6) return "critical-fixed-point";
  return end.t > 0 ? "disordered" : "ordered";
}

/**
 * The correlation-length exponent implied by the relevant eigenvalue,
 * ν = ln b / ln λ₁, for a coarse-graining that rescales lengths by b.
 *
 * This is the punchline of the renormalisation group in one line: a *number
 * measured in a laboratory* — how a fluid's compressibility diverges — is the
 * eigenvalue of a linearised map on the space of theories.
 *
 * @param b the length-rescaling factor of one RG step (> 1)
 * @param lambda1 the relevant eigenvalue (> 1)
 * @throws RangeError if either is not greater than one
 */
export function nuFromEigenvalue(b: number, lambda1 = RG_RELEVANT_EIGENVALUE): number {
  if (b <= 1) throw new RangeError("rescaling factor must exceed 1");
  if (lambda1 <= 1) throw new RangeError("relevant eigenvalue must exceed 1");
  return Math.log(b) / Math.log(lambda1);
}

function clamp(x: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, x));
}
