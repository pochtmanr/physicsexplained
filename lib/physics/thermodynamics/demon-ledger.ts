/**
 * FIG.22b: Maxwell's demon with its notebook. The gas is `doorRun` of
 * dictionary-m4-4.ts (fast molecules A → B, slow ones B → A). Here every
 * molecule that comes to the door costs one bit: 1 let through, 0 turned back.
 *
 * A used cell of memory counts as ln 2 (in units of k), the least entropy that
 * wiping it will give to the surroundings. When the memory is full it is wiped
 * and that entropy passes to the surroundings.
 */

import { doorRun, type DoorRun } from "./dictionary-m4-4";

export interface DemonLedger {
  run: DoorRun;
  /** Every decision in order: 1 let through, 0 turned back. */
  notes: Uint8Array;
  capacity: number;
}

export interface LedgerEntry {
  /** Entropy change of the gas, units of k. Never above zero. */
  gas: number;
  /** Cells in use, and how often the memory has been wiped. */
  used: number;
  wipes: number;
  /** Entropy that clearing the used cells will cost at least, units of k. */
  memory: number;
  /** Entropy already given to the surroundings by wiping, units of k. */
  surroundings: number;
  total: number;
}

/** `limit` is the speed that separates fast from slow, over the rms speed at the start. */
export function demonLedger(limit: number, capacity: number): DemonLedger {
  const run = doorRun(limit * Math.SQRT2, true);
  const notes = new Uint8Array(run.judged[run.judged.length - 1]);
  // Within one frame only the numbers are recorded: those let through are written first.
  for (let i = 1; i < run.judged.length; i++) {
    notes.fill(1, run.judged[i - 1], run.judged[i - 1] + run.passed[i] - run.passed[i - 1]);
  }
  return { run, notes, capacity };
}

export function ledgerAt({ run, capacity }: DemonLedger, frame: number): LedgerEntry {
  const bits = run.judged[frame];
  const wipes = Math.floor(bits / capacity);
  const used = bits - wipes * capacity;
  const gas = run.entropy[frame];
  const memory = used * Math.LN2;
  const surroundings = wipes * capacity * Math.LN2;
  return { gas, used, wipes, memory, surroundings, total: gas + memory + surroundings };
}
