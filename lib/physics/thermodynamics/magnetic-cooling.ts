/**
 * Magnetic cooling (adiabatic demagnetisation) of a paramagnetic salt.
 *
 * The model is the one used to design real magnetic refrigerators: free spins J
 * in an effective field made of the applied field B and the small field b of
 * the neighbouring ions, B_eff = √(B² + b²). P. Shirron, "Optimization
 * strategies for single-stage, multi-stage and continuous ADRs", Cryogenics 62
 * (2014) 140, equations 1 and 2.
 */

/** Bohr magneton over twice Boltzmann's constant, K/T. */
const HALF_MU_B_OVER_K = 0.3358569;
/** Gas constant, J/(mol K). */
const GAS_CONSTANT = 8.314462618;

/**
 * Chrome potassium alum, KCr(SO₄)₂·12H₂O: chromium ions of spin 3/2, g = 2.
 * b is set so that the entropy at 50 mK without a field is 0.89 R, the value
 * plotted by Shirron.
 */
export const CHROME_ALUM = { spin: 1.5, g: 2, neighbourField: 0.041 } as const;

/** Entropy of a mole of fully random spins, in units of R: ln(2J + 1). */
export const FULL_ENTROPY = Math.log(2 * CHROME_ALUM.spin + 1);

const { spin: J, g, neighbourField: b } = CHROME_ALUM;

/** The field each spin feels, T. */
export function effectiveField(field: number): number {
  return Math.hypot(field, b);
}

/** Entropy per mole over R, for effective field over temperature `ratio`, T/K. */
export function entropyAtRatio(ratio: number): number {
  const x = HALF_MU_B_OVER_K * g * ratio;
  if (x < 1e-4) return FULL_ENTROPY;
  const n = 2 * J + 1;
  // ln(sinh nx / sinh x), written so that large x does not overflow.
  const logRatio = (n - 1) * x + Math.log1p(-Math.exp(-2 * n * x)) - Math.log1p(-Math.exp(-2 * x));
  return Math.max(0, x / Math.tanh(x) - (n * x) / Math.tanh(n * x) + logRatio);
}

/** Entropy of the spins per mole, in units of R. */
export function spinEntropy(field: number, temperature: number): number {
  return entropyAtRatio(effectiveField(field) / temperature);
}

/** The effective field over temperature, T/K, at which the entropy is `entropy`. */
export function ratioForEntropy(entropy: number): number {
  let lo = 0;
  let hi = 200;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (entropyAtRatio(mid) > entropy) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Temperature after an isolated change of field: B_eff/T does not change. */
export function isolatedTemperature(startTemperature: number, startField: number, field: number): number {
  return (startTemperature * effectiveField(field)) / effectiveField(startField);
}

export interface CoolingCycle {
  /** Entropy before the field is raised and after, over R. */
  startEntropy: number;
  alignedEntropy: number;
  /** Heat given to the bath while the field rises, J/mol. */
  heatToBath: number;
  /** Temperature once the field has gone back to zero, K. */
  finalTemperature: number;
}

/** Raise the field at `bath` kelvin, isolate, and lower it to zero. */
export function coolingCycle(bath: number, field: number): CoolingCycle {
  const startEntropy = spinEntropy(0, bath);
  const alignedEntropy = spinEntropy(field, bath);
  return {
    startEntropy,
    alignedEntropy,
    heatToBath: GAS_CONSTANT * bath * (startEntropy - alignedEntropy),
    finalTemperature: isolatedTemperature(bath, field, 0),
  };
}

/** Heat a mole can soak up while the field is lowered at a steady `hold` temperature, J. */
export function coldCapacity(bath: number, field: number, hold: number): number {
  return GAS_CONSTANT * hold * Math.max(0, spinEntropy(0, hold) - spinEntropy(field, bath));
}

/**
 * Shares of the spins in the levels m = J, J − 1, …, −J, lined up first, for
 * effective field over temperature `ratio`, T/K.
 */
export function levelShares(ratio: number): number[] {
  const x = HALF_MU_B_OVER_K * g * ratio;
  const weights = Array.from({ length: 2 * J + 1 }, (_, k) => Math.exp(-2 * x * k));
  const total = weights.reduce((sum, w) => sum + w, 0);
  return weights.map((w) => w / total);
}

// ---- The run of a refrigerator, for the animated figure ----

/** Temperature of the helium bath, K, as in Shirron's example. */
export const BATH = 1.3;
/** Scene seconds at which each step ends. */
export const STEP_ENDS = { magnetise: 5, isolate: 6.5, lower: 11.5, hold: 17.5, warm: 20 } as const;
export const RUN_SECONDS = STEP_ENDS.warm;

export type CoolingStep = "magnetise" | "isolate" | "lower" | "hold" | "warm";
export interface CoolingState {
  step: CoolingStep;
  field: number;
  temperature: number;
  /** Over R. */
  entropy: number;
  /** True while the salt touches the bath. */
  switchClosed: boolean;
}

/**
 * State of the salt at scene time `t`. The field rises to `peak` with the salt
 * on the bath; the switch opens; the field is lowered until the salt is at
 * `hold` kelvin; then heat from the detector comes in at a steady rate of
 * entropy and the field is let down just fast enough to keep the temperature.
 * When the field is used up, the salt warms. With `forget` the switch is never
 * opened and the salt stays at the temperature of the bath.
 */
export function coolingState(t: number, peak: number, hold: number, forget = false): CoolingState {
  const { magnetise, isolate, lower, hold: held } = STEP_ENDS;
  const at = (step: CoolingStep, field: number, temperature: number): CoolingState => ({
    step,
    field,
    temperature,
    entropy: spinEntropy(field, temperature),
    switchClosed: forget || step === "magnetise",
  });
  if (t < magnetise) return at("magnetise", peak * Math.max(0, t / magnetise), BATH);
  if (t < isolate) return at("isolate", peak, BATH);
  const ratio = effectiveField(peak) / BATH;
  const target = Math.max(hold, isolatedTemperature(BATH, peak, 0));
  // The field at which the isolated salt has come down to the target.
  const stop = Math.sqrt(Math.max(0, (ratio * target) ** 2 - b * b));
  if (t < lower) {
    const field = peak + ((stop - peak) * (t - isolate)) / (lower - isolate);
    return at("lower", field, forget ? BATH : effectiveField(field) / ratio);
  }
  const aligned = entropyAtRatio(ratio);
  const spent = spinEntropy(0, target);
  const rate = (spent - aligned) / (held - lower);
  if (t < held) {
    const share = (t - lower) / (held - lower);
    if (forget) return at("hold", stop * (1 - share), BATH);
    const field = target * ratioForEntropy(aligned + rate * (t - lower));
    return at("hold", Math.sqrt(Math.max(0, field * field - b * b)), target);
  }
  if (forget) return at("warm", 0, BATH);
  // The same heat goes on arriving, and nothing is left to absorb it cold.
  const entropy = Math.min(FULL_ENTROPY * 0.995, spent + Math.max(rate, 0.02) * (Math.min(t, RUN_SECONDS) - held));
  return at("warm", 0, Math.min(BATH, b / ratioForEntropy(entropy)));
}
