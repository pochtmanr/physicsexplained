/**
 * Falling through air until drag balances weight.
 *
 * Two models. A skydiver: drag grows with the square of the speed,
 * ½·ρ·(C_d·A)·v², which has an exact solution from rest. A ball of any size:
 * the drag coefficient follows the Reynolds number, so the same formula covers
 * a cloud droplet (Stokes) and a cannonball (square law).
 *
 * All speeds are downward, in m/s. Everything is in SI units.
 */

import { G } from "@/lib/physics/friction";

// ---------------------------------------------------------------------------
// Air
// ---------------------------------------------------------------------------

/** Density of still air at a height (m) in the standard atmosphere, 0 to 32 km. */
export function airDensityAt(height: number): number {
  const R = 287.053;
  const base = [
    { h: 0, T: 288.15, p: 101325, lapse: -0.0065 },
    { h: 11000, T: 216.65, p: 22632.06, lapse: 0 },
    { h: 20000, T: 216.65, p: 5474.89, lapse: 0.001 },
  ];
  // The layers are defined in geopotential height.
  const H = (6356766 * height) / (6356766 + height);
  const layer = H < 11000 ? base[0] : H < 20000 ? base[1] : base[2];
  const T = layer.T + layer.lapse * (H - layer.h);
  const p =
    layer.lapse === 0
      ? layer.p * Math.exp((-G * (H - layer.h)) / (R * layer.T))
      : layer.p * (T / layer.T) ** (-G / (R * layer.lapse));
  return p / (R * T);
}

// ---------------------------------------------------------------------------
// Square-law drag: the skydiver
// ---------------------------------------------------------------------------

/**
 * Drag area C_d·A (m²) of a skydiver, chosen so that 90 kg at 2 km falls at
 * the usual speeds: about 190 km/h belly-down and 265 km/h head-down.
 */
export const BELLY_DRAG_AREA = 0.61;
export const HEAD_DRAG_AREA = 0.32;

/** v_t = √(2mg / (ρ·C_d·A)) */
export function terminalSpeedSquareLaw(mass: number, dragArea: number, density: number): number {
  return Math.sqrt((2 * mass * G) / (density * dragArea));
}

/** Speed after `t` seconds from rest: v_t·tanh(g·t / v_t). */
export function fallSpeedSquareLaw(t: number, vt: number): number {
  return vt * Math.tanh((G * t) / vt);
}

/** Distance fallen after `t` seconds from rest: (v_t²/g)·ln cosh(g·t / v_t). */
export function fallDistanceSquareLaw(t: number, vt: number): number {
  return ((vt * vt) / G) * Math.log(Math.cosh((G * t) / vt));
}

/** Drag as a fraction of the weight at speed `v`. 1 means balance. */
export function dragShare(v: number, vt: number): number {
  return (v / vt) ** 2;
}

/** Height to fall from rest to reach a fraction (0 to 1) of the terminal speed. */
export function dropToFraction(fraction: number, vt: number): number {
  return (-(vt * vt) / (2 * G)) * Math.log(1 - fraction * fraction);
}

/** Time to fall from rest to reach a fraction (0 to 1) of the terminal speed. */
export function timeToFraction(fraction: number, vt: number): number {
  return (vt / G) * Math.atanh(fraction);
}

/**
 * Terminal speed of an animal with a skydiver's build and posture, scaled by
 * mass: same shape and density, so length goes as m^(1/3) and speed as m^(1/6).
 */
export function spreadAnimalSpeed(mass: number): number {
  const vt = terminalSpeedSquareLaw(90, BELLY_DRAG_AREA, SEA_LEVEL_AIR.density);
  return vt * (mass / 90) ** (1 / 6);
}

// ---------------------------------------------------------------------------
// A ball of any size
// ---------------------------------------------------------------------------

/** Air at sea level and 20 °C: density (kg/m³) and viscosity (Pa·s). */
export const SEA_LEVEL_AIR = { density: 1.204, viscosity: 1.81e-5 } as const;
export const WATER_DENSITY = 1000;

export function reynoldsNumber(v: number, diameter: number): number {
  return (SEA_LEVEL_AIR.density * v * diameter) / SEA_LEVEL_AIR.viscosity;
}

/**
 * Drag coefficient of a smooth ball (Brown and Lawler's fit, good to
 * Re ≈ 2×10⁵). It tends to Stokes' 24/Re when Re is small.
 */
export function ballDragCoefficient(re: number): number {
  return (24 / re) * (1 + 0.15 * re ** 0.681) + 0.407 / (1 + 8710 / re);
}

/** Drag on a ball (N). */
export function ballDrag(v: number, diameter: number): number {
  if (v <= 0) return 0;
  const area = (Math.PI * diameter * diameter) / 4;
  const cd = ballDragCoefficient(reynoldsNumber(v, diameter));
  return 0.5 * SEA_LEVEL_AIR.density * cd * area * v * v;
}

export function ballMass(diameter: number, density: number): number {
  return (Math.PI / 6) * density * diameter ** 3;
}

/** Diameter of a ball of water with the given mass. */
export function waterBallDiameter(mass: number): number {
  return Math.cbrt((6 * mass) / (Math.PI * WATER_DENSITY));
}

/** Weight less the small buoyancy of the air (N). */
function netWeight(diameter: number, density: number): number {
  return ballMass(diameter, density - SEA_LEVEL_AIR.density) * G;
}

/** Stokes' terminal speed: grows with the square of the size. */
export function stokesTerminalSpeed(diameter: number, density: number): number {
  return ((density - SEA_LEVEL_AIR.density) * G * diameter ** 2) / (18 * SEA_LEVEL_AIR.viscosity);
}

/** Terminal speed with a fixed drag coefficient of 0.44: grows with the square root of the size. */
export function squareLawBallSpeed(diameter: number, density: number): number {
  return Math.sqrt(
    (4 * (density - SEA_LEVEL_AIR.density) * G * diameter) / (3 * 0.44 * SEA_LEVEL_AIR.density),
  );
}

/** Terminal speed of a ball falling through air at sea level. */
export function ballTerminalSpeed(diameter: number, density: number): number {
  const weight = netWeight(diameter, density);
  // Drag only grows with speed, so halve the interval in log speed.
  let lo = Math.log(1e-9);
  let hi = Math.log(1e5);
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (ballDrag(Math.exp(mid), diameter) < weight) lo = mid;
    else hi = mid;
  }
  return Math.exp((lo + hi) / 2);
}

/** Height a ball must fall from rest to reach a fraction of its terminal speed. */
export function ballDropToFraction(diameter: number, density: number, fraction: number): number {
  const vt = ballTerminalSpeed(diameter, density);
  const weight = netWeight(diameter, density);
  const mass = ballMass(diameter, density);
  // dx = v·dv / a, by the midpoint rule.
  const steps = 400;
  const dv = (fraction * vt) / steps;
  let x = 0;
  for (let i = 0; i < steps; i++) {
    const v = (i + 0.5) * dv;
    x += (v * dv * mass) / (weight - ballDrag(v, diameter));
  }
  return x;
}
