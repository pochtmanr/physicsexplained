/**
 * Two solids that share energy quanta (FIG.13c).
 *
 * A solid is N oscillators, each holding a whole number of equal quanta ε.
 * The ways of spreading q quanta over them are C(q + N − 1, q). Two solids in
 * contact, A and B, share a fixed total; the split with the largest product
 * of ways is the one where both have the same temperature, because
 * 1/T = ∂S/∂U is the slope of S = k_B ln Ω.
 *
 * Entropies are in units of k_B, energies in ε, temperatures in ε/k_B.
 * (`einstein-solid.ts` is about the heat capacity of a solid, a different use
 * of the same model.) React-free; the iOS port mirrors this file.
 */
import { lnBinomial } from "./multiplicity";
import { createRng, randomInt } from "./random";

/** ψ(x), the slope of ln Γ(x), for x > 0. */
export function digamma(x: number): number {
  if (!(x > 0)) throw new RangeError(`digamma requires x > 0, got ${x}`);
  let shift = 0;
  let y = x;
  while (y < 10) {
    shift -= 1 / y;
    y += 1;
  }
  const z = 1 / (y * y);
  return shift + Math.log(y) - 1 / (2 * y) - z * (1 / 12 - z * (1 / 120 - z / 252));
}

/** ln Ω of q quanta spread over N oscillators; defined between whole numbers too, for a smooth curve. */
export function lnSolidMultiplicity(oscillators: number, quanta: number): number {
  return lnBinomial(quanta + oscillators - 1, quanta);
}

/** Slope of ln Ω against q: ε/(k_B T), the entropy gained per quantum. */
export function entropySlope(oscillators: number, quanta: number): number {
  return digamma(quanta + oscillators) - digamma(quanta + 1);
}

/** Temperature of a solid, in ε/k_B. */
export function solidTemperature(oscillators: number, quanta: number): number {
  return 1 / entropySlope(oscillators, quanta);
}

export interface Sharing {
  /** Chance that A holds q_A quanta, for q_A = 0 … q. The chances add up to 1. */
  chance: readonly number[];
  /** Most probable q_A. */
  peak: number;
  /** Mean q_A: each oscillator holds q/(N_A + N_B) on average. */
  mean: number;
}

/** All ways of splitting q quanta between solids of N_A and N_B oscillators. */
export function energySharing(nA: number, nB: number, q: number): Sharing {
  const total = lnSolidMultiplicity(nA + nB, q);
  const chance = Array.from({ length: q + 1 }, (_, i) =>
    Math.exp(lnSolidMultiplicity(nA, i) + lnSolidMultiplicity(nB, q - i) - total),
  );
  let peak = 0;
  chance.forEach((p, i) => {
    if (p > chance[peak] * (1 + 1e-9)) peak = i;
  });
  return { chance, peak, mean: (q * nA) / (nA + nB) };
}

/** The run of FIG.13c: seconds, stored steps, and trials per oscillator over the whole run. */
export const EXCHANGE = { duration: 14, steps: 700, trialsPerOscillator: 20, seed: 1877 } as const;

/**
 * Quanta in A at every step of a run that starts with `start` of them in A.
 * One trial: pick two oscillators at random, and if the first holds a quantum,
 * hand one to the second. A trial and its reverse are equally likely, so in
 * the long run every microstate comes up equally often.
 */
export function exchangeRun(nA: number, nB: number, q: number, start: number, seed: number = EXCHANGE.seed): number[] {
  const n = nA + nB;
  const rng = createRng(seed);
  const held = new Uint16Array(n);
  for (let i = 0; i < start; i++) held[randomInt(rng, nA)]++;
  for (let i = start; i < q; i++) held[nA + randomInt(rng, nB)]++;
  let inA = start;
  const path = [inA];
  let done = 0;
  for (let s = 1; s <= EXCHANGE.steps; s++) {
    const until = Math.round((s / EXCHANGE.steps) * EXCHANGE.trialsPerOscillator * n);
    for (; done < until; done++) {
      const from = randomInt(rng, n);
      const to = randomInt(rng, n);
      if (held[from] === 0) continue;
      held[from]--;
      held[to]++;
      inA += (to < nA ? 1 : 0) - (from < nA ? 1 : 0);
    }
    path.push(inA);
  }
  return path;
}

/** Quanta in A at time t of the run. */
export function exchangeAt(path: readonly number[], time: number): number {
  const i = Math.floor((time / EXCHANGE.duration) * EXCHANGE.steps + 1e-9);
  return path[Math.min(path.length - 1, Math.max(0, i))];
}
