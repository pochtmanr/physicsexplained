/**
 * FIG.22c: one cycle of Szilárd's engine. A partition is slid in beside the
 * one molecule, the demon looks which half it is in, the molecule pushes the
 * partition out as a piston, and the note is wiped.
 *
 * Work out up to a share v of the box: k_B T ln(2v), so k_B T ln 2 at the end.
 * Heat of wiping: `waste` times the least amount k_B T ln 2, with waste ≥ 1.
 */

import { BOLTZMANN_CONSTANT } from "@/lib/physics/constants";
import { landauerLimit, szilardWork } from "./free-energy";

export type Half = "A" | "B";
export type SzilardStep = "insert" | "look" | "push" | "wipe";

export const SZILARD = {
  /** The partition begins to slide in, is in, the demon has looked, the piston moves, stops, is out, the note is gone, end. */
  drop: 1.2,
  shut: 1.6,
  seen: 2.3,
  push: 3,
  stop: 6.2,
  out: 6.6,
  wipe: 6.8,
  clean: 8.6,
  end: 9.2,
  /** Speed of the molecule in box lengths per second, and its radius in box lengths. */
  speed: 1.1,
  radius: 0.02,
} as const;

const RATE = 240;

/** Share of the box that the molecule has, from ½ to 1. */
export function pistonShare(t: number): number {
  const f = Math.min(1, Math.max(0, (t - SZILARD.push) / (SZILARD.stop - SZILARD.push)));
  return 0.5 + 0.5 * f;
}

/** Position of the molecule along the box, measured from the wall of its own half, at each 1/240 s. */
export function moleculePath(): Float64Array {
  const { drop, stop, end, speed, radius } = SZILARD;
  const count = Math.round(end * RATE) + 1;
  const path = new Float64Array(count);
  // Free flight, chosen so that at `drop` the molecule is a quarter of the way along, on its way outwards.
  const span = 1 - 2 * radius;
  const free = (t: number) => {
    const phase = 0.25 - radius + speed * (drop - t);
    const m = ((phase % (2 * span)) + 2 * span) % (2 * span);
    return radius + (m <= span ? m : 2 * span - m);
  };
  let x = 0.25;
  let v = -speed;
  for (let i = 0; i < count; i++) {
    const t = i / RATE;
    if (t <= drop) {
      path[i] = free(t);
      continue;
    }
    x += v / RATE;
    const far = (t < stop ? pistonShare(t) : 1) - radius;
    if (x < radius) {
      x = 2 * radius - x;
      v = speed;
    } else if (x > far) {
      x = 2 * far - x;
      v = -speed;
    }
    path[i] = x;
  }
  return path;
}

export interface SzilardState {
  step: SzilardStep;
  /** Along the box from the wall of A, 0 to 1. */
  molecule: number;
  /** Place of the partition along the box from the wall of A, and how far it is slid in, 0 to 1. */
  partition: number;
  inserted: number;
  /** What the memory holds; `faded` runs from 0 to 1 while it is wiped. */
  memory: Half | null;
  faded: number;
  /** Joules: work out so far, heat of wiping so far, and their difference. */
  work: number;
  heat: number;
  net: number;
}

const ramp = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));

export function szilardState(path: Float64Array, t: number, half: Half, T: number, waste: number): SzilardState {
  const S = SZILARD;
  const own = path[Math.min(path.length - 1, Math.max(0, Math.round(t * RATE)))];
  const share = pistonShare(t);
  const fromA = (p: number) => (half === "A" ? p : 1 - p);
  const work = t >= S.stop ? szilardWork(T) : BOLTZMANN_CONSTANT * T * Math.log(2 * share);
  const faded = ramp(t, S.wipe, S.clean);
  const heat = waste * landauerLimit(T) * faded;
  return {
    step: t < S.shut ? "insert" : t < S.push ? "look" : t < S.wipe ? "push" : "wipe",
    molecule: fromA(own),
    partition: fromA(share),
    inserted: Math.min(ramp(t, S.drop, S.shut), 1 - ramp(t, S.stop, S.out)),
    memory: t >= S.seen && faded < 1 ? half : null,
    faded,
    work,
    heat,
    net: work - heat,
  };
}

/** Mean work per cycle when the look is wrong with probability `error` and the piston is moved to suit, J. */
export function szilardWorkWithError(T: number, error: number): number {
  const term = (p: number) => (p > 0 ? p * Math.log(2 * p) : 0);
  return BOLTZMANN_CONSTANT * T * (term(1 - error) + term(error));
}
