/**
 * Dictionary: thermodynamic work — a gas slowly raises a loaded piston.
 * It pushes against the weight of the load and against the air above, so
 * P = P_atm + m·g/A, and its work P·A·h splits into the same two parts.
 * SI units. React-free.
 */
import { g_SI } from "@/lib/physics/constants";

export const STANDARD_ATMOSPHERE = 101_325;

export interface PistonLift {
  /** Pressure of the gas, Pa. */
  pressure: number;
  /** Volume gained, m³. */
  dV: number;
  /** Work spent on raising the load and on pushing the air back, J. */
  onLoad: number;
  onAir: number;
  /** Whole work of the gas, J. */
  work: number;
}

export function liftPiston(massKg: number, areaM2: number, riseM: number, outside = STANDARD_ATMOSPHERE): PistonLift {
  if (massKg < 0 || areaM2 <= 0 || outside < 0) throw new RangeError("mass and outside pressure must be ≥ 0, area positive");
  const pressure = outside + (massKg * g_SI) / areaM2;
  const dV = areaM2 * riseM;
  return { pressure, dV, onLoad: massKg * g_SI * riseM, onAir: outside * dV, work: pressure * dV };
}

/** The load that weighs as much as the air presses on the piston, kg. */
export function airAsLoad(areaM2: number, outside = STANDARD_ATMOSPHERE): number {
  return (outside * areaM2) / g_SI;
}
