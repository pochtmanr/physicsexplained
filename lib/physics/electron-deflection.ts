import { ELECTRON_MASS, ELEMENTARY_CHARGE, g_SI } from "./constants";

/**
 * An electron accelerated from rest through a voltage, sent midway between two
 * parallel plates and on to a screen. SI units throughout.
 *
 * x runs along the beam from the plates' entrance, y sideways from the middle
 * of the gap toward the first plate, which is positive when `plateVoltage` is.
 * The field is uniform between the plates and zero outside (no fringing), and
 * the motion is non-relativistic: below 3 kV the error is under 0.5 %.
 */
export interface DeflectionTube {
  /** Voltage that accelerated the electron, V. */
  accelVoltage: number;
  /** Voltage between the plates, V; positive when the plate at +y is positive. */
  plateVoltage: number;
  /** Length of the plates along the beam, m. */
  plateLength: number;
  /** Distance between the plates, m. */
  gap: number;
  /** From the far end of the plates to the screen, m. */
  screenDistance: number;
}

export interface Deflection {
  /** Speed along the beam, m/s. */
  speed: number;
  /** Field between the plates, N/C (signed like the plate voltage; it points toward −y when positive). */
  field: number;
  /** Sideways acceleration between the plates, m/s² (signed). */
  acceleration: number;
  /** True when the electron runs into a plate and never leaves the gap. */
  hitsPlate: boolean;
  /** Time spent between the plates, s: until it leaves, or until it hits. */
  timeInPlates: number;
  /** Time from the entrance to the screen, s; equals `timeInPlates` when it hits a plate. */
  timeTotal: number;
  /** Sideways displacement at the end of `timeInPlates`, m (signed). */
  exitY: number;
  /** Tangent of the angle to the beam at the end of `timeInPlates` (signed). */
  exitSlope: number;
  /** Displacement on the screen, m (signed), or null when a plate stops it. */
  screenY: number | null;
}

/** Speed of an electron that fell from rest through `voltage`: √(2eV/m). */
export function electronSpeed(voltage: number): number {
  return Math.sqrt((2 * ELEMENTARY_CHARGE * voltage) / ELECTRON_MASS);
}

export function deflectElectron(tube: DeflectionTube): Deflection {
  const speed = electronSpeed(tube.accelVoltage);
  const field = tube.plateVoltage / tube.gap;
  // The force is against the field, so toward the positive plate.
  const acceleration = (ELEMENTARY_CHARGE * field) / ELECTRON_MASS;
  const crossing = tube.plateLength / speed;
  const half = tube.gap / 2;
  const hitsPlate = 0.5 * Math.abs(acceleration) * crossing * crossing >= half;
  const timeInPlates = hitsPlate ? Math.sqrt(tube.gap / Math.abs(acceleration)) : crossing;
  const exitY = 0.5 * acceleration * timeInPlates * timeInPlates;
  const exitSlope = (acceleration * timeInPlates) / speed;
  return {
    speed,
    field,
    acceleration,
    hitsPlate,
    timeInPlates,
    timeTotal: hitsPlate ? timeInPlates : timeInPlates + tube.screenDistance / speed,
    exitY,
    exitSlope,
    screenY: hitsPlate ? null : exitY + exitSlope * tube.screenDistance,
  };
}

/** Position and velocity `t` seconds after the electron enters the plates (t < 0: still on its way in). */
export function electronAt(d: Deflection, t: number): { x: number; y: number; vx: number; vy: number } {
  const time = Math.min(t, d.timeTotal);
  const inField = Math.min(Math.max(time, 0), d.timeInPlates);
  const after = Math.max(time - d.timeInPlates, 0);
  const vy = d.acceleration * inField;
  return {
    x: d.speed * time,
    y: 0.5 * d.acceleration * inField * inField + vy * after,
    vx: d.speed,
    vy,
  };
}

/** How far gravity alone moves a body that starts level, in time t: ½gt², m. */
export function gravityDrop(t: number): number {
  return 0.5 * g_SI * t * t;
}
