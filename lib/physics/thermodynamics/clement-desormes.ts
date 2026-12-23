/**
 * The Clément–Desormes experiment, in the form used in teaching laboratories.
 * A flask holds gas at room temperature, a little above the pressure of the
 * air. A valve is opened, the gas rushes out and cools, the valve is shut, and
 * the gas left behind warms up again. Two heights on a water gauge give γ.
 */

export const CD = {
  /** Pressure of the outside air, Pa. */
  p0: 101_325,
  /** Room temperature, K. */
  room: 293.15,
  /** Pressure of one centimetre of water, Pa. */
  perCm: 98.0665,
  /** The run waits this long before the valve opens, s. */
  wait: 3,
  /** Time in which the gas rushes out, s. */
  vent: 0.2,
  /** Time constant with which the cold gas warms up to the room, s. */
  tau: 10,
  /** Length of the run, s. */
  end: 65,
} as const;

export interface FlaskState {
  /** Extra pressure in the flask, as a height of water, cm. */
  height: number;
  /** Temperature of the gas in the flask, K. */
  temperature: number;
  valveOpen: boolean;
}

const pressureAt = (cm: number) => CD.p0 + cm * CD.perCm;

/** Temperature right after the gas has rushed out: T = T_room (p₀/p₁)^((γ−1)/γ), K. */
export function ventedTemperature(h1: number, gamma: number): number {
  return CD.room * Math.pow(CD.p0 / pressureAt(h1), (gamma - 1) / gamma);
}

/** Temperature `t` seconds after the valve opened, K. */
function temperatureAfterOpening(t: number, h1: number, gamma: number): number {
  if (t <= 0) return CD.room;
  if (t < CD.vent) {
    const p = pressureAt(h1 * (1 - t / CD.vent));
    return CD.room * Math.pow(p / pressureAt(h1), (gamma - 1) / gamma);
  }
  return CD.room - (CD.room - ventedTemperature(h1, gamma)) * Math.exp(-(t - CD.vent) / CD.tau);
}

/** The flask at time `t`, for a first height h1 (cm) and a valve open for `open` seconds. */
export function flaskAt(t: number, h1: number, gamma: number, open: number): FlaskState {
  const since = t - CD.wait;
  const temperature = temperatureAfterOpening(since, h1, gamma);
  if (since <= 0) return { height: h1, temperature, valveOpen: false };
  if (since < CD.vent) return { height: h1 * (1 - since / CD.vent), temperature, valveOpen: true };
  if (since < open) return { height: 0, temperature, valveOpen: true };
  const shut = temperatureAfterOpening(open, h1, gamma);
  return { height: (CD.p0 * (temperature / shut - 1)) / CD.perCm, temperature, valveOpen: false };
}

/** The height the gauge settles at after the gas has warmed up, cm. */
export function finalHeight(h1: number, gamma: number, open: number): number {
  const shut = temperatureAfterOpening(Math.max(open, CD.vent), h1, gamma);
  return (CD.p0 * (CD.room / shut - 1)) / CD.perCm;
}

/** γ from the two heights: h₁/(h₁ − h₂), good for small overpressures. */
export function gammaFromHeights(h1: number, h2: number): number {
  return h1 / (h1 - h2);
}

/** γ from the two pressures with no approximation: ln(p₁/p₀)/ln(p₁/p₂). */
export function gammaFromPressures(h1: number, h2: number): number {
  return Math.log(pressureAt(h1) / CD.p0) / Math.log(pressureAt(h1) / pressureAt(h2));
}
