/**
 * FIG.27 THE THIRD LAW — pure-TS helpers.
 *
 * Walther Nernst, Berlin, 1906: as T → 0, the entropy change of any isothermal
 * process tends to zero. Planck sharpened it — the constant is zero itself, for
 * a perfect crystal, because the ground state is unique and S = k ln Ω → k ln 1.
 * And the two statements have a third, equivalent face: absolute zero is
 * unattainable in any finite number of steps.
 *
 * This module carries the two pictures the topic runs on:
 *
 *   1. S(T) as T → 0 for three cases. A perfect crystal goes to zero on the
 *      Debye T³ law. Ice does not: proton disorder leaves Pauling's residual
 *      k ln(3/2) per molecule. A glass does not either, for a different reason
 *      — it fell out of equilibrium at T_g and froze its disorder in.
 *
 *   2. The unattainability staircase. Each adiabatic demagnetisation step
 *      hops between two S(T) curves. Because BOTH curves are pinned to the same
 *      point at T = 0 (that is exactly what the third law says), the steps must
 *      converge — the gap they exploit closes faster than they can cross it.
 *      Infinitely many steps, finite destination, and it is not zero.
 *
 * The second picture is the important one: unattainability is not an extra
 * postulate bolted on. It is what S(0) being common to all curves *implies*.
 *
 * Temperatures are kelvin, entropies J/(mol·K). React-free, typed.
 */

import { K_B } from "./distributions";
import { R_GAS, N_A } from "./ideal-gas";

export { K_B, R_GAS, N_A };

/** Which low-temperature entropy story a substance tells. */
export type EntropyCase = "crystal" | "ice" | "glass";

/** A substance's S(T) behaviour on the approach to absolute zero. */
export interface EntropyCurveSpec {
  kind: EntropyCase;
  /** Display name. */
  label: string;
  /** Debye temperature θ_D, K — sets how fast the lattice entropy dies. */
  debyeTemperature: number;
  /** Molar residual entropy as T → 0, J/(mol·K). Zero for a perfect crystal. */
  residualEntropy: number;
  /**
   * Freezing-in temperature, K — below this a glass stops equilibrating and
   * its configurational entropy is stranded. Null for equilibrium substances.
   */
  glassTemperature: number | null;
  /** The one-line story. */
  note: string;
}

/**
 * Pauling's residual entropy of ice, per molecule: k_B ln(3/2).
 *
 * The Bernal–Fowler ice rules say each oxygen has two protons close and two
 * far (each H bonded to one O, one H per bond). Pauling's 1935 counting
 * argument: 2^(2N) proton placements on the 2N bonds, of which a fraction
 * (6/16) survive the rules at each oxygen, giving Ω ≈ 2^(2N)(6/16)^N = (3/2)^N.
 * So S = k_B ln(3/2) per molecule — about 3.37 J/(mol·K).
 *
 * Giauque and Stout measured 3.4 ± 0.2 J/(mol·K) in 1936. Pauling had done it
 * on the back of an envelope, and he was right.
 */
export const ICE_RESIDUAL_PER_MOLECULE = K_B * Math.log(1.5);

/** Pauling's ice residual entropy, per mole: R ln(3/2) ≈ 3.37 J/(mol·K). */
export const ICE_RESIDUAL_MOLAR = R_GAS * Math.log(1.5);

/**
 * Residual entropy of a substance with `omega` equally likely ground-state
 * configurations per molecule: S = R ln Ω per mole.
 *
 * Ω = 1 (a unique ground state) gives exactly zero — Planck's statement.
 * Ω = 3/2 gives ice. Ω = 2 gives carbon monoxide, whose molecules are so
 * nearly symmetric (CO vs OC) that they freeze in either orientation at
 * random: R ln 2 ≈ 5.76 J/(mol·K), against a measured ~4.6.
 *
 * @param omega ground-state degeneracy per molecule (≥ 1)
 * @returns molar residual entropy, J/(mol·K)
 */
export function residualEntropyMolar(omega: number): number {
  if (omega < 1) throw new RangeError("degeneracy must be at least 1");
  return R_GAS * Math.log(omega);
}

/**
 * Debye molar heat capacity in the low-temperature limit:
 *
 *   C_v = (12π⁴/5) R (T/θ_D)³.
 *
 * The T³ is the point. Lattice vibrations freeze out as the temperature falls,
 * so the heat capacity itself vanishes — and a substance with no heat capacity
 * has no heat left to remove. This is the third law showing up as the reason
 * cooling gets harder rather than easier near the floor.
 *
 * @param tK temperature, K
 * @param debyeTemperature θ_D, K
 */
export function debyeHeatCapacity(tK: number, debyeTemperature: number): number {
  if (tK < 0) throw new RangeError("temperature must be non-negative");
  if (debyeTemperature <= 0) throw new RangeError("θ_D must be positive");
  return DEBYE_COEFF * R_GAS * Math.pow(tK / debyeTemperature, 3);
}

/** 12π⁴/5 — the coefficient of the Debye T³ law. */
export const DEBYE_COEFF = (12 * Math.PI ** 4) / 5;

/**
 * Debye lattice entropy, integrating S = ∫₀ᵀ (C_v/T) dT with the T³ law:
 *
 *   S = (4π⁴/5) R (T/θ_D)³ = C_v(T)/3.
 *
 * It vanishes as T³, which is Planck's S → 0 made quantitative. Valid only for
 * T ≪ θ_D; this module only ever uses it in that regime.
 */
export function debyeEntropy(tK: number, debyeTemperature: number): number {
  return debyeHeatCapacity(tK, debyeTemperature) / 3;
}

/**
 * Sommerfeld electronic entropy of a metal: S = γT, linear in T.
 *
 * Only electrons within ~k_BT of the Fermi surface can be excited, so their
 * contribution dies linearly rather than cubically — and therefore *dominates*
 * the T³ lattice term at low enough T. It still goes to zero, which is all the
 * third law asks.
 *
 * @param tK temperature, K
 * @param gamma Sommerfeld coefficient, J/(mol·K²) — e.g. 0.00136 for copper
 */
export function sommerfeldEntropy(tK: number, gamma: number): number {
  if (tK < 0) throw new RangeError("temperature must be non-negative");
  if (gamma < 0) throw new RangeError("γ must be non-negative");
  return gamma * tK;
}

/**
 * Molar entropy at temperature T for one of the three cases, in the low-T
 * regime the scene plots.
 *
 * All three curves have the *same shape* — a Debye T³ tail — and differ only
 * in where they land at T = 0:
 *
 *   crystal → 0            (Planck: unique ground state, Ω = 1)
 *   ice     → R ln(3/2)    (Pauling: proton disorder survives)
 *   glass   → frozen S_c   (not equilibrium at all: it stopped relaxing at T_g)
 *
 * Note what ice and glass do *not* violate. Nernst's statement is that ΔS → 0
 * for isothermal processes as T → 0, and a constant offset does not disturb
 * that at all. It is Planck's sharpening that ice dents, and only because ice's
 * ground state is genuinely degenerate. The glass is a different animal: it is
 * not in equilibrium, so equilibrium thermodynamics is not making a claim about
 * it in the first place.
 */
export function entropyAt(tK: number, spec: EntropyCurveSpec): number {
  if (tK < 0) throw new RangeError("temperature must be non-negative");
  const lattice = debyeEntropy(tK, spec.debyeTemperature);

  if (spec.kind === "glass" && spec.glassTemperature !== null) {
    // Above T_g the glass would still be relaxing and could in principle shed
    // its configurational entropy; below T_g it is stranded and the residual
    // is simply frozen in. Model that as a smooth switch-off at T_g.
    const frozen =
      tK >= spec.glassTemperature
        ? spec.residualEntropy
        : spec.residualEntropy * (0.72 + 0.28 * (tK / spec.glassTemperature));
    return lattice + frozen;
  }

  return lattice + spec.residualEntropy;
}

/**
 * The three S(T) stories the scene draws. Debye temperatures are the standard
 * tabulated values; the glass's configurational entropy is a representative
 * figure for a good glass-former rather than a specific measured compound.
 */
export const ENTROPY_CURVES: readonly EntropyCurveSpec[] = [
  {
    kind: "crystal",
    label: "Perfect crystal",
    debyeTemperature: 100,
    residualEntropy: 0,
    glassTemperature: null,
    note: "One way to be perfectly ordered: Ω = 1, so S = k ln Ω = 0. Planck's sharpening of Nernst, and the case the third law is stated for.",
  },
  {
    kind: "ice",
    label: "Ice",
    debyeTemperature: 100,
    residualEntropy: ICE_RESIDUAL_MOLAR,
    glassTemperature: null,
    note: "The oxygens sit on a perfect lattice, but the protons do not: each O has two H close and two far, and there are (3/2)^N ways to arrange that. Pauling counted them in 1935 and got R ln(3/2) = 3.37 J/(mol·K); Giauque and Stout measured 3.4 ± 0.2 the next year.",
  },
  {
    kind: "glass",
    label: "Glass",
    debyeTemperature: 100,
    residualEntropy: 12,
    glassTemperature: 30,
    note: "Not a violation of anything — a glass is not in equilibrium. Cooled through T_g it stops being able to find its ground state at all, and freezes its configurational disorder in place. The residual is a record of how fast you cooled it.",
  },
];

/** Look up one of the three curves. */
export function entropyCurveOf(kind: EntropyCase): EntropyCurveSpec {
  const found = ENTROPY_CURVES.find((c) => c.kind === kind);
  if (!found) throw new RangeError(`unknown entropy case: ${kind}`);
  return found;
}

/** Sample an S(T) curve for plotting, from tMin to tMax inclusive. */
export function sampleEntropyCurve(
  spec: EntropyCurveSpec,
  tMin: number,
  tMax: number,
  samples = 160,
): { tK: number; s: number }[] {
  if (samples < 2) throw new RangeError("need at least 2 samples");
  if (tMax <= tMin) throw new RangeError("require tMax > tMin");
  const out: { tK: number; s: number }[] = [];
  for (let i = 0; i < samples; i++) {
    const tK = tMin + ((tMax - tMin) * i) / (samples - 1);
    out.push({ tK, s: entropyAt(tK, spec) });
  }
  return out;
}

// ── The unattainability staircase ─────────────────────────────────────────

/** One leg of the cooling staircase. */
export interface StaircaseStep {
  /** 1-based step number. */
  index: number;
  /** Temperature entering this step, K. */
  tStart: number;
  /** Temperature after the adiabatic leg, K. */
  tEnd: number;
  /** Entropy on the upper (low-field) curve at tStart, J/(mol·K). */
  sStart: number;
  /** Entropy after the isothermal leg — the lower (high-field) curve. */
  sAfterIsotherm: number;
}

/**
 * The unattainability staircase: repeated (isothermal magnetise → adiabatic
 * demagnetise) cycles, each starting where the last one stopped.
 *
 * The `ratio` is the fraction of the temperature a single adiabatic leg
 * retains — for an ideal paramagnet demagnetised from B_i to B_f it is simply
 * B_f/B_i, so ratio = 0.5 means "each step halves the temperature".
 *
 * And that is exactly why zero is unreachable. Halving forever is a geometric
 * sequence: T_n = T_0 · r^n, which is positive for every finite n. Each step is
 * a real, finite operation that really does make things colder, and the limit
 * is reached only after infinitely many of them. That is the unattainability
 * statement, and it is not a separate law — it is a direct consequence of both
 * S(T) curves meeting at T = 0, which is what Nernst's theorem asserts. If the
 * curves met anywhere else, one step would land you on zero.
 *
 * @param tStart starting temperature, K
 * @param steps how many cycles to run
 * @param ratio temperature retained per adiabatic leg, in (0, 1)
 * @param upper the low-field S(T) curve (isothermal legs start here)
 * @param lower the high-field S(T) curve (isothermal legs end here)
 */
export function unattainabilityStaircase(
  tStart: number,
  steps: number,
  ratio: number,
  upper: EntropyCurveSpec,
  lower: EntropyCurveSpec,
): StaircaseStep[] {
  if (tStart <= 0) throw new RangeError("starting temperature must be positive");
  if (steps < 1) throw new RangeError("need at least one step");
  if (ratio <= 0 || ratio >= 1) throw new RangeError("ratio must lie in (0, 1)");

  const out: StaircaseStep[] = [];
  let t = tStart;
  for (let i = 1; i <= steps; i++) {
    const tEnd = t * ratio;
    out.push({
      index: i,
      tStart: t,
      tEnd,
      sStart: entropyAt(t, upper),
      sAfterIsotherm: entropyAt(t, lower),
    });
    t = tEnd;
  }
  return out;
}

/**
 * Temperature after `n` staircase steps: T_n = T_0 · rⁿ. Positive for every
 * finite n, and that — not any engineering shortfall — is the third law's
 * unattainability statement.
 */
export function staircaseTemperature(
  tStart: number,
  steps: number,
  ratio: number,
): number {
  if (tStart <= 0) throw new RangeError("starting temperature must be positive");
  if (steps < 0) throw new RangeError("steps must be non-negative");
  if (ratio <= 0 || ratio >= 1) throw new RangeError("ratio must lie in (0, 1)");
  return tStart * Math.pow(ratio, steps);
}

/**
 * How many steps to get from `tStart` down to `tTarget` — always finite for
 * any positive target, and infinite for a target of exactly zero, which is the
 * whole content of the law.
 *
 * @returns the step count, or Infinity if tTarget is 0
 */
export function stepsToReach(
  tStart: number,
  tTarget: number,
  ratio: number,
): number {
  if (tStart <= 0) throw new RangeError("starting temperature must be positive");
  if (tTarget < 0) throw new RangeError("target must be non-negative");
  if (ratio <= 0 || ratio >= 1) throw new RangeError("ratio must lie in (0, 1)");
  if (tTarget === 0) return Infinity;
  if (tTarget >= tStart) return 0;
  return Math.ceil(Math.log(tTarget / tStart) / Math.log(ratio));
}
