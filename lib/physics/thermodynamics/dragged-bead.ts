/**
 * A plastic bead in water, pulled along by a moving light trap: the smallest
 * film in which time can seem to run backwards.
 *
 * The trap is a spring of light whose centre starts to move at a steady speed.
 * On average the bead lags behind and the trap does work, which ends up as
 * heat in the water: entropy is made. Over short times the kicks of the water
 * can push the bead ahead, and then the water does the work and entropy falls.
 *
 * Wang, Sevick, Mittag, Searles and Evans, PRL 89, 050601 (2002). The closed
 * forms and the values below follow Tasaki, Terasaki and Monnai,
 * arXiv:cond-mat/0208154, who fitted that experiment.
 *
 * SI units; entropy is counted in units of Boltzmann's constant.
 */

import { BOLTZMANN_K } from "./boltzmann-entropy";
import { createRng, gaussian } from "./random";

const RADIUS = 3.15e-6;
const TEMPERATURE = 303;
/** Water at 303 K, Pa·s. */
const VISCOSITY = 0.8e-3;
/** Drag of a sphere the water slips past, kg/s. */
const DRAG = 4 * Math.PI * VISCOSITY * RADIUS;

export const BEAD = {
  radius: RADIUS,
  /** Drag over trap stiffness: how long the bead takes to settle, s. */
  settling: 2.5,
  /** Speed of the trap in the experiment, m/s. */
  speed: 1.25e-6,
  duration: 3,
  /** Time between samples, s. */
  step: 0.02,
} as const;

const STIFFNESS = DRAG / BEAD.settling;
/** Typical wander of the bead in a trap at rest, m. */
export const BEAD_WANDER = Math.sqrt((BOLTZMANN_K * TEMPERATURE) / STIFFNESS);

/** How far the bead trails the trap on average, m. */
export function meanLag(time: number, speed: number): number {
  return speed * BEAD.settling * (1 - Math.exp(-time / BEAD.settling));
}

/** Entropy made by time t, averaged over many runs, in units of k. */
export function meanEntropy(time: number, speed: number): number {
  return ((speed * speed * DRAG) / (BOLTZMANN_K * TEMPERATURE)) * (time - meanLag(time, 1));
}

export interface BeadRun {
  /** Bead less trap centre at each sample, m. Positive: ahead of the trap. */
  offset: number[];
  /** Entropy made since the start at each sample, in units of k. */
  entropy: number[];
}

/** One run. The same seed gives the same kicks whatever the speed. */
export function beadRun(seed: number, speed: number): BeadRun {
  const rng = createRng(seed);
  const keep = Math.exp(-BEAD.step / BEAD.settling);
  const kick = BEAD_WANDER * Math.sqrt(1 - keep * keep);
  const samples = Math.round(BEAD.duration / BEAD.step);
  const rate = (STIFFNESS * speed) / (BOLTZMANN_K * TEMPERATURE);
  let wander = gaussian(rng, 0, BEAD_WANDER);
  const offset = [wander];
  const entropy = [0];
  for (let i = 1; i <= samples; i++) {
    wander = wander * keep + gaussian(rng, 0, kick);
    offset.push(wander - meanLag(i * BEAD.step, speed));
    entropy.push(entropy[i - 1] - (rate * BEAD.step * (offset[i] + offset[i - 1])) / 2);
  }
  return { offset, entropy };
}

/** Complementary error function, to about one part in ten million. */
function erfc(x: number): number {
  const z = Math.abs(x);
  const t = 1 / (1 + 0.5 * z);
  const poly = [
    -1.26551223, 1.00002368, 0.37409196, 0.09678418, -0.18628806, 0.27886807, -1.13520398, 1.48851587, -0.82215223,
    0.17087277,
  ].reduceRight((sum, c) => sum * t + c, 0);
  const value = t * Math.exp(-z * z + poly);
  return x >= 0 ? value : 2 - value;
}

/**
 * Share of runs that have lost entropy by time t. The entropy made is normally
 * distributed with a variance of twice its mean.
 */
export function backwardShare(time: number, speed: number): number {
  return 0.5 * erfc(Math.sqrt(Math.max(0, meanEntropy(time, speed))) / 2);
}

/**
 * Chance that a film showing this much entropy made is running the right way,
 * if it was as likely to be shown backwards: 1/(1 + e^(−S/k)).
 */
export function forwardChance(entropy: number): number {
  return 1 / (1 + Math.exp(-entropy));
}
