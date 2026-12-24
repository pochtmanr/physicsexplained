/**
 * Charging a capacitor through a resistor, with the energy account.
 * SI units throughout.
 */

export interface ChargingState {
  /** Charge on the capacitor, C. */
  q: number;
  /** Heat released in the resistor so far, J. */
  heat: number;
  /** Work done by the source so far, J. */
  work: number;
}

/**
 * Advances the state by `dt` with the source at a constant voltage `Vs`.
 *
 * Exact, so the result does not depend on the frame rate: the voltage across
 * the resistor, Vs − q/C, dies away as e^(−t/RC), and the heat is the integral
 * of its square over R.
 */
export function stepCharging(state: ChargingState, Vs: number, R: number, C: number, dt: number): ChargingState {
  const vR = Vs - state.q / C;
  const left = Math.exp(-dt / (R * C));
  const dq = C * vR * (1 - left);
  return {
    q: state.q + dq,
    heat: state.heat + 0.5 * C * vR * vR * (1 - left * left),
    work: state.work + Vs * dq,
  };
}

/**
 * Voltage of a source that climbs to `V0` in `steps` equal steps, the first at
 * t = 0, spread evenly over `total` seconds.
 */
export function steppedSource(V0: number, steps: number, total: number, t: number): number {
  const taken = Math.min(steps, Math.floor((t / total) * steps + 1e-9) + 1);
  return (V0 * taken) / steps;
}

/**
 * Heat lost when a capacitor is charged to `V` in `steps` equal voltage steps,
 * each left to settle: C V² / (2N). One step is the familiar lost half.
 */
export function chargingLoss(C: number, V: number, steps = 1): number {
  return (0.5 * C * V * V) / steps;
}
