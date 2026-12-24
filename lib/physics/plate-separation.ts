import { energyStored, parallelPlateCapacitance, plateForce } from "./capacitance";

/**
 * A charged capacitor whose plates are moved, slowly, from a gap `d0` to a gap
 * `d`. SI units, empty gap, no fringing.
 *
 * - `battery`: a battery of voltage `V0` stays connected, so V is fixed.
 * - `isolated`: the capacitor was charged to `V0` at `d0` and then
 *   disconnected, so Q is fixed.
 */
export type PlateMode = "battery" | "isolated";

export interface PlateSetup {
  /** Plate area, m². */
  area: number;
  /** Starting gap, m. */
  d0: number;
  /** Voltage at the starting gap, V. */
  V0: number;
}

export interface PlateState {
  C: number;
  Q: number;
  V: number;
  E: number;
  /** Pull of each plate on the other, N. */
  F: number;
  /** Energy stored now, J. */
  U: number;
}

export function plateState({ area, d0, V0 }: PlateSetup, d: number, mode: PlateMode): PlateState {
  const C = parallelPlateCapacitance(area, d);
  const V = mode === "battery" ? V0 : (parallelPlateCapacitance(area, d0) * V0) / C;
  const E = V / d;
  return { C, Q: C * V, V, E, F: plateForce(E, area), U: energyStored(C, V) };
}

/**
 * Work the hand does against the plates' pull from `d0` to `d`: the integral
 * of F over the gap. Negative when the plates are let closer together.
 *
 * With Q fixed the pull is constant. With V fixed it falls as 1/d², and
 * ∫ F₀ (d₀/x)² dx = F₀ d₀² (1/d₀ − 1/d).
 */
export function handWork(setup: PlateSetup, d: number, mode: PlateMode): number {
  const { d0 } = setup;
  const F0 = plateState(setup, d0, mode).F;
  return mode === "isolated" ? F0 * (d - d0) : F0 * d0 * d0 * (1 / d0 - 1 / d);
}

/**
 * Work the battery does while the plates move: V₀ times the charge it
 * delivers. Negative when charge is pushed back into it, 0 when there is no
 * battery.
 */
export function batteryWork(setup: PlateSetup, d: number, mode: PlateMode): number {
  if (mode === "isolated") return 0;
  return setup.V0 * (plateState(setup, d, mode).Q - plateState(setup, setup.d0, mode).Q);
}
