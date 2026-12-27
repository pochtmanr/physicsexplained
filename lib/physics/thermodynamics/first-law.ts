/**
 * FIG.06 INTERNAL ENERGY AND THE FIRST LAW — the balance itself.
 *
 *   ΔU = Q − W
 *
 * with the sign convention of the whole branch:
 *   - Q > 0 when heat flows into the system,
 *   - W > 0 when the system does work on its surroundings.
 *
 * It holds for a closed system. U belongs to the state; Q and W are amounts of
 * energy that cross the boundary. React-free; energies in joules.
 */

/** The first-law balance for one process: ΔU = Q − W. */
export interface FirstLawAccount {
  /** Heat added to the system, J (signed: + in). */
  Q: number;
  /** Work done by the system, J (signed: + out). */
  W: number;
  /** Resulting change in internal energy, J. */
  deltaU: number;
}

/**
 * The first law: ΔU = Q − W.
 *
 * @param Q heat added to the system (J, positive = in)
 * @param W work done by the system (J, positive = out)
 */
export function firstLaw(Q: number, W: number): FirstLawAccount {
  return { Q, W, deltaU: Q - W };
}

/** Heat from the other two: Q = ΔU + W. */
export function heatFrom(deltaU: number, W: number): number {
  return deltaU + W;
}

/** Work from the other two: W = Q − ΔU. */
export function workFrom(deltaU: number, Q: number): number {
  return Q - deltaU;
}

/** The ready-made processes of the accounting figure. */
export type ProcessPreset = "heating" | "expansion" | "stirring" | "cycle";

/**
 * Heat and work of each ready-made process, J. In `cycle` the substance is back
 * in its starting state, so the work is not free: it equals the net heat.
 */
export const PROCESS_PRESETS: Readonly<Record<ProcessPreset, { Q: number; W: number }>> = {
  heating: { Q: 800, W: 0 },
  expansion: { Q: 1000, W: 600 },
  stirring: { Q: 0, W: -600 },
  cycle: { Q: 600, W: 600 },
};

/**
 * True if a machine that claims these totals for one complete cycle would
 * break the first law. Over a cycle ΔU = 0, so the net work must equal the net
 * heat: more work is a perpetual motion machine of the first kind, less work
 * means energy has vanished.
 *
 * @param qNetIn net heat absorbed over the cycle (J)
 * @param wNetOut net work delivered over the cycle (J)
 * @param tol numerical tolerance (J)
 */
export function violatesFirstLaw(qNetIn: number, wNetOut: number, tol = 1e-9): boolean {
  return Math.abs(firstLaw(qNetIn, wNetOut).deltaU) > tol;
}
