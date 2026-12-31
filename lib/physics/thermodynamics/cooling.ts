/**
 * FIG.29 THE APPROACH TO ABSOLUTE ZERO — Joule–Thomson expansion and the
 * spin-½ model of magnetic cooling. The timeline, the measured inversion
 * temperatures and laser cooling are in cold-frontier.ts, the salt of the
 * magnetic refrigerator in magnetic-cooling.ts.
 *
 * This module carries the two pieces of physics the cold frontier runs on:
 *
 *   1. Joule–Thomson expansion — throttle a gas through a porous plug at
 *      constant enthalpy. Whether it cools or warms depends on the sign of
 *      μ_JT = (∂T/∂P)_H, which for a van der Waals gas is positive only below
 *      the inversion temperature T_inv = 2a/(Rb). Hydrogen and helium warm on
 *      throttling at room temperature — which is why liquefying them needed
 *      pre-cooling, and why the cascade had to be climbed one cryogen at a time.
 *
 *   2. Adiabatic demagnetisation — the entropy of an ideal paramagnet depends
 *      on B and T only through the ratio B/T. Magnetise isothermally (entropy
 *      leaves as heat), decouple, then demagnetise at constant entropy: B/T
 *      must hold, so T falls in proportion to B. The residual internal field
 *      is what stops this at a floor rather than at zero — the third law,
 *      arriving as an engineering fact.
 *
 * Temperatures are kelvin, pressures pascal, magnetic fields tesla. React-free.
 */

import { BOHR_MAGNETON as BOHR_MAGNETON_SI } from "@/lib/physics/constants";
import { K_B } from "./distributions";
import { R_GAS } from "./ideal-gas";

export { K_B, R_GAS };

/** Avogadro constant, mol⁻¹ (CODATA, exact since 2019 SI). */
export const N_A = 6.02214076e23;

// ── Joule–Thomson expansion ───────────────────────────────────────────────

/** Van der Waals parameters and heat capacity for one gas. */
export interface JTGas {
  /** Display name. */
  name: string;
  /** Chemical formula, for labels. */
  formula: string;
  /** Van der Waals attraction parameter a, Pa·m⁶/mol². */
  a: number;
  /** Van der Waals excluded-volume parameter b, m³/mol. */
  b: number;
  /** Molar heat capacity at constant pressure, J/(mol·K). */
  cp: number;
  /** Normal boiling point at 1 atm, K — the prize for liquefying it. */
  boilingPoint: number;
}

/**
 * The Joule–Thomson coefficient μ_JT = (∂T/∂P)_H, K/Pa, to first order in the
 * van der Waals corrections:
 *
 *   μ_JT ≈ (1/C_p) · (2a/(RT) − b).
 *
 * Positive means throttling *cools* the gas (pressure falls, so a positive
 * dT/dP gives a negative ΔT); negative means throttling *warms* it. The two
 * terms are a tug-of-war: `a` is molecular attraction — pulling apart against
 * it costs kinetic energy, which cools the gas — while `b` is the finite size
 * of the molecules, which does the reverse. Attraction wins at low T.
 *
 * @param tK temperature, K
 * @param gas the working gas
 * @returns dT/dP in K/Pa
 */
export function jouleThomsonCoefficient(tK: number, gas: JTGas): number {
  if (tK <= 0) throw new RangeError("temperature must be positive (kelvin)");
  return ((2 * gas.a) / (R_GAS * tK) - gas.b) / gas.cp;
}

/**
 * The inversion temperature T_inv = 2a/(Rb): the temperature at which μ_JT
 * changes sign. Above it, throttling warms the gas; below it, throttling
 * cools. This single number is why the cascade existed.
 *
 * Air's inversion temperature is far above room temperature, so Linde could
 * simply throttle it. Hydrogen's is 204 K and helium's 43 K when measured, both *below*
 * room temperature, so throttling them warm does nothing but heat them up.
 * Each had to be pre-cooled below its own inversion point first — by the
 * previous cryogen in the chain.
 */
export function inversionTemperature(gas: JTGas): number {
  return (2 * gas.a) / (R_GAS * gas.b);
}

/** Does throttling this gas at temperature `tK` cool it? */
export function coolsOnThrottling(tK: number, gas: JTGas): boolean {
  return jouleThomsonCoefficient(tK, gas) > 0;
}

/**
 * Temperature change from throttling across a pressure drop, ΔT ≈ μ_JT · ΔP,
 * valid for a small drop (μ_JT is treated as constant across it).
 *
 * @param tK starting temperature, K
 * @param deltaP pressure change, Pa — negative for a drop across the plug
 * @param gas the working gas
 */
export function throttlingTemperatureChange(
  tK: number,
  deltaP: number,
  gas: JTGas,
): number {
  return jouleThomsonCoefficient(tK, gas) * deltaP;
}

/**
 * The gases of the cascade, in the order they fell, with the tabulated van der
 * Waals constants. The formula gives inversion temperatures of 852, 224 and
 * 35 K for N₂, H₂ and He, against 607, 204 and 43 K measured: rough values,
 * in the right order.
 */
export const JT_GASES: readonly JTGas[] = [
  {
    name: "Nitrogen",
    formula: "N₂",
    a: 0.137,
    b: 3.87e-5,
    cp: 29.1,
    boilingPoint: 77.4,
  },
  {
    name: "Oxygen",
    formula: "O₂",
    a: 0.138,
    b: 3.19e-5,
    cp: 29.4,
    boilingPoint: 90.2,
  },
  {
    name: "Hydrogen",
    formula: "H₂",
    a: 0.0248,
    b: 2.66e-5,
    cp: 28.8,
    boilingPoint: 20.3,
  },
  {
    name: "Helium",
    formula: "He",
    a: 0.00346,
    b: 2.38e-5,
    cp: 20.8,
    boilingPoint: 4.2,
  },
];

/** Look up a cascade gas by formula. */
export function jtGasByFormula(formula: string): JTGas {
  const found = JT_GASES.find((g) => g.formula === formula);
  if (!found) throw new RangeError(`unknown gas: ${formula}`);
  return found;
}

// ── Adiabatic demagnetisation ─────────────────────────────────────────────

/**
 * Molar entropy of an ideal spin-½ paramagnet in field B at temperature T:
 *
 *   S/R = ln(2 cosh x) − x tanh x,   x = μB/(k_B T).
 *
 * The two limits are the whole story. At x → 0 (weak field or high T) the
 * spins are disordered and S → R ln 2 — one bit per spin. At x → ∞ (strong
 * field or low T) the spins are locked along the field and S → 0.
 *
 * Crucially S depends on B and T *only through their ratio*. That is what
 * makes the cooling cycle work.
 *
 * @param bTesla field magnitude, T
 * @param tK temperature, K
 * @param momentJPerT magnetic moment per spin, J/T (default: one Bohr magneton)
 * @returns molar entropy, J/(mol·K), in [0, R ln 2]
 */
export function paramagnetEntropy(
  bTesla: number,
  tK: number,
  momentJPerT: number = BOHR_MAGNETON,
): number {
  if (tK <= 0) throw new RangeError("temperature must be positive (kelvin)");
  const x = (momentJPerT * Math.abs(bTesla)) / (K_B * tK);
  // ln(2 cosh x) − x tanh x, computed stably for large x where cosh overflows:
  // ln(2 cosh x) → |x| + ln(1 + e^(−2|x|)), and tanh x → 1.
  const lnTwoCosh = Math.abs(x) + Math.log1p(Math.exp(-2 * Math.abs(x)));
  return R_GAS * (lnTwoCosh - x * Math.tanh(x));
}

/** The Bohr magneton, J/T — the natural magnetic moment of an electron spin. */
export const BOHR_MAGNETON = BOHR_MAGNETON_SI;

/** The maximum molar entropy of a spin-½ paramagnet: R ln 2, one bit per spin. */
export const SPIN_HALF_MAX_ENTROPY = R_GAS * Math.LN2;

/**
 * The final temperature after an adiabatic (constant-entropy) demagnetisation
 * from (B_i, T_i) down to field B_f.
 *
 * Because S depends only on B/T, holding S fixed holds B/T fixed:
 *
 *   T_f = T_i · B_f/B_i.
 *
 * Halve the field and you halve the temperature. This looks like a route to
 * zero — set B_f = 0 and read off T_f = 0 — and that is exactly the trap the
 * third law springs. No sample has zero field: the spins sit in the residual
 * internal field of their neighbours, `bResidual`, so the honest formula is
 *
 *   T_f = T_i · √(B_f² + b_res²) / √(B_i² + b_res²),
 *
 * which is bounded below by T_i · b_res/√(B_i² + b_res²) > 0. You cannot get
 * to zero, no matter how far you turn down the magnet.
 *
 * @param tInitial starting temperature, K
 * @param bInitial starting field, T
 * @param bFinal final field, T
 * @param bResidual internal residual field, T (default 0.01 T, a typical salt)
 */
export function demagnetisationFinalTemperature(
  tInitial: number,
  bInitial: number,
  bFinal: number,
  bResidual: number = RESIDUAL_FIELD_DEFAULT,
): number {
  if (tInitial <= 0) throw new RangeError("temperature must be positive (kelvin)");
  if (bInitial <= 0) throw new RangeError("initial field must be positive");
  if (bFinal < 0) throw new RangeError("final field must be non-negative");
  if (bResidual < 0) throw new RangeError("residual field must be non-negative");
  const effIn = Math.hypot(bInitial, bResidual);
  const effOut = Math.hypot(bFinal, bResidual);
  return (tInitial * effOut) / effIn;
}

/**
 * A typical residual internal field in a paramagnetic salt, tesla — the dipole
 * field the spins feel from each other once the external magnet is off. It is
 * the reason adiabatic demagnetisation has a floor.
 */
export const RESIDUAL_FIELD_DEFAULT = 0.01;

/** The three legs of one demagnetisation cooling cycle. */
export type DemagStep = "magnetise" | "decouple" | "demagnetise";

/** State of the salt at one stage of the cycle. */
export interface DemagState {
  step: DemagStep;
  /** Applied (dialled) field, T — what the operator sets on the magnet. */
  bTesla: number;
  /** Temperature, K. */
  tK: number;
  /** Molar entropy, J/(mol·K). */
  entropy: number;
  /** What is happening, in one sentence. */
  note: string;
}

/**
 * The field the spins actually feel: the applied field combined with the
 * residual internal field of their neighbours, √(B² + b_res²).
 *
 * Entropy must always be evaluated at this effective field, never at the bare
 * applied one — otherwise turning the magnet fully off would appear to restore
 * full entropy at any temperature, and the adiabatic step would not conserve S.
 * The residual field is precisely what puts a floor under the cooling.
 */
export function effectiveField(
  bApplied: number,
  bResidual: number = RESIDUAL_FIELD_DEFAULT,
): number {
  return Math.hypot(bApplied, bResidual);
}

/**
 * One full adiabatic-demagnetisation cycle, as the scene animates it.
 *
 *   1. Magnetise isothermally at T_i: the field aligns the spins, their
 *      entropy falls, and the difference leaves as heat into the bath (which
 *      is still connected, and is usually pumped liquid helium).
 *   2. Decouple: break the thermal link. Nothing changes yet — this is the
 *      step that makes the next one adiabatic.
 *   3. Demagnetise adiabatically: turn the field down at constant entropy.
 *      The order of the spins stays as it is, because S depends on B/T alone,
 *      so T falls with B: to T_i·B_f/B_i while B is far above the residual field.
 */
export function demagnetisationCycle(
  tInitial: number,
  bInitial: number,
  bFinal: number,
  bResidual: number = RESIDUAL_FIELD_DEFAULT,
): [DemagState, DemagState, DemagState, DemagState] {
  const tFinal = demagnetisationFinalTemperature(
    tInitial,
    bInitial,
    bFinal,
    bResidual,
  );
  // Entropy always reads the effective field — see `effectiveField`.
  const sAt = (bApplied: number, tK: number) =>
    paramagnetEntropy(effectiveField(bApplied, bResidual), tK);

  return [
    {
      step: "magnetise",
      bTesla: 0,
      tK: tInitial,
      entropy: sAt(0, tInitial),
      note: "Start: spins point every which way, carrying nearly R ln 2 of entropy, in thermal contact with the helium bath.",
    },
    {
      step: "magnetise",
      bTesla: bInitial,
      tK: tInitial,
      entropy: sAt(bInitial, tInitial),
      note: "Magnetise isothermally: the field lines the spins up, their entropy drops, and the difference is dumped into the bath as heat. Temperature unchanged.",
    },
    {
      step: "decouple",
      bTesla: bInitial,
      tK: tInitial,
      entropy: sAt(bInitial, tInitial),
      note: "Break the thermal link. Nothing moves — but from here on, entropy has nowhere to go, which is the whole point.",
    },
    {
      step: "demagnetise",
      bTesla: bFinal,
      tK: tFinal,
      entropy: sAt(bFinal, tFinal),
      note: "Demagnetise adiabatically: the entropy of the spins stays the same, so the temperature falls with the field.",
    },
  ];
}
