/**
 * FIG.26 THE APPROACH TO ABSOLUTE ZERO — pure-TS helpers.
 *
 * Heike Kamerlingh Onnes, Leiden, 10 July 1908: helium liquefies at 4.2 K.
 * His laboratory motto — *Door meten tot weten*, "through measurement to
 * knowledge" — is carved over the door. For decades the coldest place in the
 * known universe was a Dutch workbench.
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
 * simply throttle it. Hydrogen's is ~205 K and helium's ~45 K, both *below*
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
 * The gases of the cascade, in the order they fell. Van der Waals constants
 * are the standard tabulated values; inversion temperatures computed from them
 * reproduce the textbook figures to within the model's accuracy (the van der
 * Waals estimate runs high — helium's true maximum inversion temperature is
 * ~45 K — but the *ordering* and the sign changes, which are what matter here,
 * are right).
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
 *      The spins re-randomise, and the entropy they take back has to come from
 *      somewhere — it comes out of the lattice vibrations, i.e. out of the
 *      temperature. T plunges to T_i·B_f/B_i.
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
      note: "Demagnetise adiabatically: the spins re-randomise, and the entropy they reclaim is paid for out of the lattice vibrations. The temperature plunges.",
    },
  ];
}

// ── The cold frontier, as a timeline ──────────────────────────────────────

/** One milestone on the road down. */
export interface ColdMilestone {
  /** Year achieved. */
  year: number;
  /** Temperature reached, K. */
  tK: number;
  /** What was cooled, or what the record was. */
  label: string;
  /** The technique that got there. */
  technique: string;
  /** Who, and the one-line story. */
  note: string;
}

/**
 * "Coldest achieved" from 1877 to the 2010s. The span is eleven orders of
 * magnitude, 90 K down to ~10⁻¹⁰ K, which is why the scene plots it
 * logarithmically — and why the curve never touches the axis.
 *
 * Note the pattern: each entry is not an improvement on the last one's method
 * but a *replacement* of it. Every factor of a thousand cost a new idea,
 * because the old technique's own physics ran out. That is the third law
 * showing up as a history of engineering.
 */
export const COLD_MILESTONES: readonly ColdMilestone[] = [
  {
    year: 1877,
    tK: 90,
    label: "Liquid oxygen",
    technique: "Cascade + expansion",
    note: "Louis Cailletet in Paris and Raoul Pictet in Geneva produced a mist of liquid oxygen within days of each other — the first of the 'permanent gases' to fall.",
  },
  {
    year: 1883,
    tK: 77,
    label: "Liquid nitrogen",
    technique: "Cascade cooling",
    note: "Wróblewski and Olszewski in Kraków collected liquid nitrogen in a measurable quantity — the first stable pool of a permanent gas rather than a fleeting mist.",
  },
  {
    year: 1898,
    tK: 20,
    label: "Liquid hydrogen",
    technique: "Joule–Thomson + pre-cooling",
    note: "James Dewar at the Royal Institution. Hydrogen warms on throttling at room temperature, so he pre-cooled it below its 205 K inversion point first — and kept it in the vacuum flask he had invented in 1892.",
  },
  {
    year: 1908,
    tK: 4.2,
    label: "Liquid helium",
    technique: "Joule–Thomson + hydrogen pre-cooling",
    note: "Kamerlingh Onnes in Leiden, 10 July. The last gas to fall. Three years later, in the same cold liquid, he found the resistance of mercury drop to exactly zero — superconductivity.",
  },
  {
    year: 1922,
    tK: 0.83,
    label: "Pumped helium",
    technique: "Evaporative cooling",
    note: "Onnes again, pumping on the vapour above liquid helium to drive evaporation. Below ~1 K the vapour pressure collapses and the method stalls — the first hard floor.",
  },
  {
    year: 1933,
    tK: 0.25,
    label: "Paramagnetic salt",
    technique: "Adiabatic demagnetisation",
    note: "William Giauque at Berkeley, realising Debye's 1926 proposal. Broke the millikelvin barrier and won the 1949 Nobel in chemistry.",
  },
  {
    year: 1956,
    tK: 1e-3,
    label: "Millikelvin",
    technique: "Adiabatic demagnetisation",
    note: "Successive demagnetisation stages, each starting where the last stopped. The staircase converges — every step costs more and buys less.",
  },
  {
    year: 1965,
    tK: 1e-2,
    label: "Continuous millikelvin",
    technique: "³He/⁴He dilution refrigeration",
    note: "Not a record but a revolution: the first fridge to hold millikelvin *continuously* instead of for one shot. It is the standard platform under every quantum computer today.",
  },
  {
    year: 1995,
    tK: 1.7e-7,
    label: "Bose–Einstein condensate",
    technique: "Laser + evaporative cooling",
    note: "Cornell and Wieman in Boulder, 170 nanokelvin — cold enough for a new state of matter to appear.",
  },
  {
    year: 1997,
    tK: 1e-6,
    label: "Optical molasses",
    technique: "Laser cooling",
    note: "Chu, Cohen-Tannoudji, and Phillips share the Nobel. Photon recoil drains kinetic energy from atoms directly, reaching microkelvin — colder than interstellar space, which sits at 2.7 K.",
  },
  {
    year: 2003,
    tK: 4.5e-10,
    label: "Sodium gas",
    technique: "Magnetic trap + evaporation",
    note: "Ketterle's group at MIT: 450 picokelvin, half a billionth of a degree.",
  },
  {
    year: 2015,
    tK: 5e-10,
    label: "Optical lattice",
    technique: "Laser cooling in a lattice",
    note: "Sub-nanokelvin, and still not zero. Eleven orders of magnitude below the first liquid oxygen, and the floor is no nearer than when Onnes started.",
  },
];

/** The coldest milestone on record. */
export function coldestMilestone(): ColdMilestone {
  return COLD_MILESTONES.reduce((a, b) => (b.tK < a.tK ? b : a));
}

/**
 * The record envelope: the coldest temperature achieved *as of* each milestone,
 * i.e. the running minimum in year order.
 *
 * Not every milestone is a record. Dilution refrigeration (1965) runs warmer
 * than the demagnetisation records that preceded it but was the first to hold
 * millikelvin *continuously*; laser cooling (1997) is warmer than the 1995
 * condensate but is the technique that made it reachable. Plotting a
 * "coldest achieved" line straight through those points would draw an upward
 * tick that never happened — the record never went back up. The envelope is
 * what descends monotonically; the milestones sit on or above it.
 */
export function recordEnvelope(): { milestone: ColdMilestone; envelopeK: number; isRecord: boolean }[] {
  let best = Infinity;
  return COLD_MILESTONES.map((m) => {
    const isRecord = m.tK < best;
    if (isRecord) best = m.tK;
    return { milestone: m, envelopeK: best, isRecord };
  });
}

/**
 * The temperature of the cosmic microwave background, K — the ambient
 * temperature of empty space, and the number every laboratory cryostat has
 * beaten since the 1930s. Deep space is not cold by laboratory standards.
 */
export const CMB_TEMPERATURE = 2.725;
