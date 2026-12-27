/**
 * Maths of the dictionary figures of wave 4, term set 4: Boltzmann's H in a gas
 * that settles, how fast a small error grows through collisions, two systems
 * small enough to come back, two answers to "what was the past like?", and a
 * door that sorts molecules.
 *
 * Speeds are in units of √(kT/m), so the mean of v² is 3 in space and 2 in a plane.
 * Entropies are in units of k.
 */

import { erf } from "./heat-transfer";
import { lnBinomial } from "./multiplicity";
import { createRng, gaussian, randomInt, type Rng } from "./random";

// ---- H-theorem: a gas of colliding molecules settles ---------------------------

export const SETTLE = {
  binWidth: 0.25,
  /** The last bin also takes every faster molecule. */
  bins: 20,
  /** Length of a run, in collisions made by each molecule on average. */
  length: 12,
  samples: 240,
  seed: 1872,
  /** The two speeds of the mixed start: half the molecules each, mean square 3. */
  slow: 0.5,
  fast: Math.sqrt(5.75),
} as const;

export type SettleStart = "one" | "two";

/** Share of a gas at equilibrium that is slower than v (Maxwell's distribution). */
export const maxwellShareBelow = (v: number) =>
  erf(v / Math.SQRT2) - Math.sqrt(2 / Math.PI) * v * Math.exp((-v * v) / 2);

/** Maxwell's shares in the bins of the figure; the last one runs to infinity. */
export function maxwellBins(): number[] {
  const { bins, binWidth } = SETTLE;
  return Array.from({ length: bins }, (_, i) =>
    (i === bins - 1 ? 1 : maxwellShareBelow((i + 1) * binWidth)) - maxwellShareBelow(i * binWidth));
}

const MAXWELL_BINS = maxwellBins();

/**
 * How far H stands above its lowest value, per molecule: Σ p ln(p / p_Maxwell).
 * The energy is fixed, so this equals ∫f ln f d³v minus the same for Maxwell's
 * curve, up to the width of the bins. Times −k it is the entropy still to come.
 */
export function hAboveLowest(counts: ArrayLike<number>): number {
  let total = 0;
  for (let i = 0; i < counts.length; i++) total += counts[i];
  let h = 0;
  for (let i = 0; i < counts.length; i++) {
    const p = counts[i] / total;
    if (p > 0) h += p * Math.log(p / MAXWELL_BINS[i]);
  }
  return h;
}

export interface SettleRun {
  /** Molecules in each speed bin, one array per sample. */
  counts: Uint16Array[];
  h: number[];
  /** Mean H above the lowest value over the last half of the run, and its typical swing. */
  settled: number;
  swing: number;
}

/**
 * Elastic collisions of hard balls, with nobody's position followed: partners are
 * drawn at random, more often when they approach fast, and fly apart in a random
 * direction. Drawing at random is Boltzmann's assumption that partners are strangers.
 */
export function settleRun(molecules: number, start: SettleStart): SettleRun {
  const { binWidth, bins, length, samples, seed, slow, fast } = SETTLE;
  const rng = createRng(seed);
  const v = new Float64Array(3 * molecules);
  const direction = (speed: number, at: number, sign = 1) => {
    const z = 2 * rng() - 1;
    const phi = 2 * Math.PI * rng();
    const r = Math.sqrt(1 - z * z);
    v[at] = sign * speed * r * Math.cos(phi);
    v[at + 1] = sign * speed * r * Math.sin(phi);
    v[at + 2] = sign * speed * z;
  };
  for (let i = 0; i < molecules; i++) {
    direction(start === "one" ? Math.sqrt(3) : i % 2 === 0 ? slow : fast, 3 * i);
  }
  const tally = () => {
    const c = new Uint16Array(bins);
    for (let i = 0; i < molecules; i++) {
      // The nudge keeps a speed that sits on the edge of a bin from being split by rounding.
      const speed = Math.hypot(v[3 * i], v[3 * i + 1], v[3 * i + 2]);
      c[Math.min(bins - 1, Math.floor(speed / binWidth + 1e-9))]++;
    }
    return c;
  };
  const counts = [tally()];
  let done = 0;
  for (let s = 1; s <= samples; s++) {
    const until = Math.round((s * length * molecules) / (2 * samples));
    while (done < until) {
      const i = 3 * randomInt(rng, molecules);
      const j = 3 * randomInt(rng, molecules);
      if (i === j) continue;
      const rel = Math.hypot(v[i] - v[j], v[i + 1] - v[j + 1], v[i + 2] - v[j + 2]);
      if (rng() * 12 > rel) continue;
      const cx = (v[i] + v[j]) / 2;
      const cy = (v[i + 1] + v[j + 1]) / 2;
      const cz = (v[i + 2] + v[j + 2]) / 2;
      const z = 2 * rng() - 1;
      const phi = 2 * Math.PI * rng();
      const r = Math.sqrt(1 - z * z);
      const dx = (rel / 2) * r * Math.cos(phi);
      const dy = (rel / 2) * r * Math.sin(phi);
      const dz = (rel / 2) * z;
      v[i] = cx + dx;
      v[i + 1] = cy + dy;
      v[i + 2] = cz + dz;
      v[j] = cx - dx;
      v[j + 1] = cy - dy;
      v[j + 2] = cz - dz;
      done++;
    }
    counts.push(tally());
  }
  const h = counts.map(hAboveLowest);
  const late = h.slice(Math.floor(h.length / 2));
  const settled = late.reduce((a, b) => a + b, 0) / late.length;
  const swing = Math.sqrt(late.reduce((a, b) => a + (b - settled) ** 2, 0) / late.length);
  return { counts, h, settled, swing };
}

// ---- Loschmidt's paradox: an error grows with every collision -------------------

/** N₂ at 300 K and 1 atm (charter §3): free path and diameter in metres, time between collisions in seconds. */
export const AIR = { freePath: 67e-9, diameter: 0.37e-9, between: 1.4e-10 } as const;

/**
 * An error of direction δ shifts a molecule by λδ after its free path, and a
 * shift b of the point of impact turns the way out by about 2b/d. So one
 * collision multiplies the error by about 2λ/d.
 */
export const errorGrowth = (freePath: number = AIR.freePath, diameter: number = AIR.diameter) =>
  (2 * freePath) / diameter;

/** Collisions until an error of 10^exponent has grown to order one. */
export const collisionsUntilLost = (exponent: number, growth = errorGrowth()) =>
  Math.ceil((-exponent * Math.LN10) / Math.log(growth));

// ---- Poincaré recurrence: hands that never keep step ----------------------------

/** Turns made by each hand while the first makes one: no two have a common beat. */
export const DIAL_RATES = [1, Math.SQRT2, Math.sqrt(3), Math.sqrt(5)] as const;

/** Angle of a hand from where it started, in degrees, from −180 to 180. */
export function dialAngle(rate: number, time: number): number {
  const turns = rate * time;
  return 360 * (turns - Math.round(turns));
}

/** How far the state is from its start: the angle of the hand that is furthest off. */
export const dialDistance = (hands: number, time: number) =>
  Math.max(...DIAL_RATES.slice(0, hands).map((r) => Math.abs(dialAngle(r, time))));

export interface Approach {
  time: number;
  /** Degrees. */
  distance: number;
}

/** The closest the hands come to their start while the first hand passes the top for the k-th time. */
export function closestAt(hands: number, k: number): Approach {
  const rates = DIAL_RATES.slice(0, hands);
  const near = rates.map((r) => Math.round(r * k));
  let best: Approach = { time: k, distance: dialDistance(hands, k) };
  // The largest of several |rᵢt − mᵢ| is least where two of them are equal.
  for (let i = 0; i < hands; i++) {
    for (let j = i + 1; j < hands; j++) {
      for (const sign of [1, -1]) {
        const time = (near[i] - sign * near[j]) / (rates[i] - sign * rates[j]);
        if (Math.abs(time - k) > 0.5) continue;
        const distance = dialDistance(hands, time);
        if (distance < best.distance) best = { time, distance };
      }
    }
  }
  return best;
}

/** Every new record of closeness up to `turns` turns of the first hand. */
export function closestRecords(hands: number, turns: number): Approach[] {
  const records: Approach[] = [];
  let least = Infinity;
  for (let k = 1; k <= turns; k++) {
    const a = closestAt(hands, k);
    if (a.distance < least - 1e-12) {
      least = a.distance;
      records.push(a);
    }
  }
  return records;
}

/**
 * Mean time between visits to within `degrees` of the start, over an endless run.
 * The states fill all angles evenly. A visit begins when some hand enters its
 * window while the others are inside theirs, which happens Σrᵢ (ε/180°)^(n−1) times per turn.
 */
export function meanReturn(hands: number, degrees: number): number {
  const total = DIAL_RATES.slice(0, hands).reduce((a, b) => a + b, 0);
  return 1 / (total * (degrees / 180) ** (hands - 1));
}

// ---- Poincaré recurrence: the Ehrenfests' balls ---------------------------------

export const URN = { steps: 4000, seed: 1907, duration: 14 } as const;

export interface UrnRun {
  /** Balls in the first half after each step. */
  inFirst: Uint8Array;
  /** The ball that moved at each step (step 0 has none). */
  moved: Int8Array;
  /** Steps at which all the balls are back in the first half. */
  returns: number[];
}

/** All N balls start in the first half; each step one ball, picked by lot, changes sides. */
export function urnRun(balls: number, steps: number = URN.steps, seed: number = URN.seed): UrnRun {
  const rng = createRng(seed + balls);
  const inFirst = new Uint8Array(steps + 1);
  const moved = new Int8Array(steps + 1).fill(-1);
  const side = new Uint8Array(balls).fill(1);
  const returns: number[] = [];
  let n = balls;
  inFirst[0] = n;
  for (let s = 1; s <= steps; s++) {
    const b = randomInt(rng, balls);
    side[b] = 1 - side[b];
    n += side[b] ? 1 : -1;
    moved[s] = b;
    inFirst[s] = n;
    if (n === balls) returns.push(s);
  }
  return { inFirst, moved, returns };
}

/** Which balls are in the first half after `step` steps. */
export function urnSides(run: UrnRun, balls: number, step: number): boolean[] {
  const side = new Array<boolean>(balls).fill(true);
  for (let s = 1; s <= step; s++) side[run.moved[s]] = !side[run.moved[s]];
  return side;
}

/** Mean number of steps between two visits to "all in the first half": 2^N (Kac). */
export const urnMeanReturn = (balls: number) => 2 ** balls;

/** Step shown at a moment of the film: one by one at first, then faster and faster. */
export const urnStepAt = (time: number) =>
  Math.min(URN.steps, Math.floor(time + (URN.steps - URN.duration) * (time / URN.duration) ** 4));

// ---- Past hypothesis: what the present says about the past -----------------------

/** Molecules change sides at random, on average once per unit of time. */
export const PRESENT = { molecules: 100 } as const;

/** Share in the emptier half, `age` after all the molecules were in the other one. */
export const shareAfter = (age: number) => (1 - Math.exp(-2 * age)) / 2;

/** Expected share a time `apart` from a moment with share `now`, before it or after it, if only `now` is known. */
export const shareIfOnlyNow = (now: number, apart: number) => 0.5 + (now - 0.5) * Math.exp(-2 * Math.abs(apart));

/** Entropy of the sharing between the halves, as a part of its greatest value ln 2 per molecule. */
export function shareEntropy(x: number): number {
  const part = (p: number) => (p > 0 ? -p * Math.log(p) : 0);
  return (part(x) + part(1 - x)) / Math.LN2;
}

/** log₁₀ of the chance to find at most `few` of the molecules in a chosen half, by luck alone. */
export function log10AtMost(molecules: number, few: number): number {
  const peak = lnBinomial(molecules, few);
  let sum = 0;
  for (let k = 0; k <= few; k++) sum += Math.exp(lnBinomial(molecules, k) - peak);
  return (peak + Math.log(sum) - molecules * Math.LN2) / Math.LN10;
}

// ---- Maxwell's demon: the sorting door -------------------------------------------

export const DOOR = {
  molecules: 200,
  /** The box is 2 long and 1 high, with the wall in the middle and the door in the wall. */
  from: 0.35,
  to: 0.65,
  length: 24,
  steps: 4800,
  every: 6,
  /** Side of the cells in which molecules may collide, and the width of a molecule. */
  cell: 0.2,
  width: 0.035,
  seed: 1867,
} as const;

export interface DoorRun {
  /** Positions [x0, y0, x1, y1, …] per frame. */
  frames: Float32Array[];
  /** 1 where the molecule is fast at that frame. */
  fast: Uint8Array[];
  /** Temperatures as multiples of the starting one, and molecules in the first half. */
  tempA: number[];
  tempB: number[];
  inA: number[];
  /** Entropy of the gas minus its value at the start, in units of k. */
  entropy: number[];
  /** Molecules that came to the door, and those let through, up to each frame. */
  judged: number[];
  passed: number[];
}

/**
 * Entropy of two shares of a flat ideal gas, each at equilibrium with itself, minus
 * that of the even gas: Σ Nᵢ [ln(N/2Nᵢ) + ln(Tᵢ/T)], in units of k. Never above zero.
 */
export function gasEntropyChange(nA: number, tA: number, nB: number, tB: number): number {
  const n = nA + nB;
  const mean = (nA * tA + nB * tB) / n;
  const part = (count: number, T: number) => (count > 0 ? count * (Math.log(n / (2 * count)) + Math.log(T / mean)) : 0);
  return part(nA, tA) + part(nB, tB);
}

/**
 * A gas in two halves with a door. With the demon, only molecules faster than
 * `limit` may go from A to B and only slower ones from B to A. Without it the
 * door stands open. Inside a half, molecules that are close may collide:
 * their relative velocity turns by a random angle, which keeps energy and momentum.
 */
export function doorRun(limit: number, demon: boolean): DoorRun {
  const { molecules: n, from, to, length, steps, every, cell, width, seed } = DOOR;
  const rng: Rng = createRng(seed);
  const x = new Float64Array(n);
  const y = new Float64Array(n);
  const vx = new Float64Array(n);
  const vy = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    x[i] = (i < n / 2 ? 0 : 1) + rng();
    y[i] = rng();
    vx[i] = gaussian(rng);
    vy[i] = gaussian(rng);
  }
  // Both halves start at exactly the same temperature, 1.
  for (const start of [0, n / 2]) {
    let square = 0;
    for (let i = start; i < start + n / 2; i++) square += vx[i] ** 2 + vy[i] ** 2;
    const scale = Math.sqrt(n / square);
    for (let i = start; i < start + n / 2; i++) {
      vx[i] *= scale;
      vy[i] *= scale;
    }
  }
  const out: DoorRun = { frames: [], fast: [], tempA: [], tempB: [], inA: [], entropy: [], judged: [], passed: [] };
  let judged = 0;
  let passed = 0;
  const record = () => {
    const frame = new Float32Array(2 * n);
    const fast = new Uint8Array(n);
    let nA = 0;
    let eA = 0;
    let eB = 0;
    for (let i = 0; i < n; i++) {
      frame[2 * i] = x[i];
      frame[2 * i + 1] = y[i];
      const square = vx[i] ** 2 + vy[i] ** 2;
      fast[i] = square > limit * limit ? 1 : 0;
      if (x[i] < 1) {
        nA++;
        eA += square;
      } else eB += square;
    }
    const tA = nA > 0 ? eA / (2 * nA) : 0;
    const tB = nA < n ? eB / (2 * (n - nA)) : 0;
    out.frames.push(frame);
    out.fast.push(fast);
    out.tempA.push(tA);
    out.tempB.push(tB);
    out.inA.push(nA);
    out.entropy.push(gasEntropyChange(nA, tA, n - nA, tB));
    out.judged.push(judged);
    out.passed.push(passed);
  };
  record();
  const dt = length / steps;
  const across = Math.round(2 / cell);
  const up = Math.round(1 / cell);
  const members: number[][] = Array.from({ length: across * up }, () => []);
  for (let s = 1; s <= steps; s++) {
    for (const m of members) m.length = 0;
    for (let i = 0; i < n; i++) {
      const inA = x[i] < 1;
      let nx = x[i] + vx[i] * dt;
      if (inA !== nx < 1) {
        const at = y[i] + (vy[i] * dt * (1 - x[i])) / (nx - x[i]);
        let open = at > from && at < to;
        if (open) {
          judged++;
          if (demon) open = inA === vx[i] ** 2 + vy[i] ** 2 > limit * limit;
          if (open) passed++;
        }
        if (!open) {
          nx = 2 - nx;
          vx[i] = -vx[i];
          // Never exactly on the wall, where it would count as the other side.
          if (inA && nx >= 1) nx = 1 - 1e-9;
          if (!inA && nx < 1) nx = 1;
        }
      }
      if (nx < 0 || nx > 2) {
        nx = nx < 0 ? -nx : 4 - nx;
        vx[i] = -vx[i];
      }
      let ny = y[i] + vy[i] * dt;
      if (ny < 0 || ny > 1) {
        ny = ny < 0 ? -ny : 2 - ny;
        vy[i] = -vy[i];
      }
      x[i] = nx;
      y[i] = ny;
      // Which half is asked of x itself, so that no pair is ever taken across the wall.
      const col = Math.min(up - 1, Math.floor((nx < 1 ? nx : nx - 1) / cell)) + (nx < 1 ? 0 : up);
      members[Math.min(up - 1, Math.floor(ny / cell)) * across + col].push(i);
    }
    for (const m of members) {
      for (let a = 0; a < m.length; a++) {
        for (let b = a + 1; b < m.length; b++) {
          const i = m[a];
          const j = m[b];
          const rx = vx[i] - vx[j];
          const ry = vy[i] - vy[j];
          const rel = Math.hypot(rx, ry);
          if (rng() * cell * cell > 2 * width * rel * dt) continue;
          const angle = 2 * Math.PI * rng();
          const cx = (vx[i] + vx[j]) / 2;
          const cy = (vy[i] + vy[j]) / 2;
          vx[i] = cx + (rel / 2) * Math.cos(angle);
          vy[i] = cy + (rel / 2) * Math.sin(angle);
          vx[j] = cx - (rel / 2) * Math.cos(angle);
          vy[j] = cy - (rel / 2) * Math.sin(angle);
        }
      }
    }
    if (s % every === 0) record();
  }
  return out;
}

/** Time between two frames of a door run. */
export const DOOR_FRAME = (DOOR.length * DOOR.every) / DOOR.steps;
