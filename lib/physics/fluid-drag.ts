/**
 * Drag in numbers: the measured drag coefficient of a smooth sphere at every
 * speed, the coefficients of common shapes, a cyclist, a ball sinking in a
 * viscometer and Millikan's oil drop. SI units; Reynolds numbers use the diameter.
 */

import { ELEMENTARY_CHARGE, g_SI } from "@/lib/physics/constants";
import { quadraticDrag, stokesDrag } from "@/lib/physics/friction";
import { SEA_LEVEL_AIR } from "@/lib/physics/terminal-fall";

// ---------------------------------------------------------------------------
// The sphere
// ---------------------------------------------------------------------------

export const SPHERE_RE_MAX = 1e6;
/** Start and end of the drag crisis in the correlation below. */
export const CRISIS_START = 3.38e5;
export const CRISIS_END = 4e5;

/** Stokes' law written as a drag coefficient. */
export const stokesCoefficient = (re: number): number => 24 / re;

/**
 * Drag coefficient of a smooth sphere in a smooth stream, up to Re = 10⁶: the
 * "standard drag curve" of Clift, Grace and Weber, Bubbles, Drops, and
 * Particles (1978), Table 5.2. The last piece starts 0.02 below the one before
 * it, so the end of the crisis is taken from whichever is larger.
 */
export function sphereDragCoefficient(re: number): number {
  const w = Math.log10(re);
  if (re < 0.01) return 24 / re + 3 / 16;
  if (re < 20) return (24 / re) * (1 + 0.1315 * re ** (0.82 - 0.05 * w));
  if (re < 260) return (24 / re) * (1 + 0.1935 * re ** 0.6305);
  if (re < 1500) return 10 ** (1.6435 - 1.1242 * w + 0.1558 * w * w);
  if (re < 1.2e4) return 10 ** (-2.4571 + 2.5558 * w - 0.9295 * w * w + 0.1049 * w ** 3);
  if (re < 4.4e4) return 10 ** (-1.9181 + 0.637 * w - 0.0636 * w * w);
  if (re < CRISIS_START) return 10 ** (-4.339 + 1.5809 * w - 0.1546 * w * w);
  return Math.max(re < 4.1e5 ? 29.78 - 5.3 * w : 0, 0.1 * w - 0.49);
}

export const sphereReynolds = (v: number, diameter: number, density: number, viscosity: number): number =>
  (density * v * diameter) / viscosity;

/** Drag on a smooth sphere (N), any speed with Re ≤ 10⁶. */
export function sphereDrag(v: number, diameter: number, density: number, viscosity: number): number {
  if (v <= 0) return 0;
  const cd = sphereDragCoefficient(sphereReynolds(v, diameter, density, viscosity));
  return quadraticDrag(v, density, cd, (Math.PI * diameter ** 2) / 4);
}

/** Smooth balls in air at 20 °C: diameter (m) and speed (m/s). */
export const AIR_BALLS = {
  droplet: { diameter: 2e-5, speed: 0.012 },
  drizzle: { diameter: 5e-4, speed: 2 },
  tableTennis: { diameter: 0.04, speed: 10 },
  football: { diameter: 0.22, speed: 30 },
} as const;
export type AirBallId = keyof typeof AIR_BALLS;
export const airBallReynolds = (id: AirBallId): number =>
  sphereReynolds(AIR_BALLS[id].speed, AIR_BALLS[id].diameter, SEA_LEVEL_AIR.density, SEA_LEVEL_AIR.viscosity);

// ---------------------------------------------------------------------------
// Shapes
// ---------------------------------------------------------------------------

/** Typical coefficients on frontal area, Engineering ToolBox; the sphere as on the topic page. */
export const SHAPE_COEFFICIENTS = {
  cup: 1.42,
  disc: 1.1,
  sphere: 0.45,
  dome: 0.42,
  streamlined: 0.04,
} as const;
export type ShapeId = keyof typeof SHAPE_COEFFICIENTS;

/** Drag in air on a round shape of the given width (N). */
export const shapeDrag = (id: ShapeId, width: number, v: number): number =>
  quadraticDrag(v, SEA_LEVEL_AIR.density, SHAPE_COEFFICIENTS[id], (Math.PI * width ** 2) / 4);

/** Width of the flat disc that has the same drag at the same speed. */
export const equalDragDisc = (id: ShapeId, width: number): number =>
  width * Math.sqrt(SHAPE_COEFFICIENTS[id] / SHAPE_COEFFICIENTS.disc);

// ---------------------------------------------------------------------------
// A cyclist on a level road
// ---------------------------------------------------------------------------

/** Drag area C_d·A, m² (Engineering ToolBox: 1.1 × 0.51, 0.88 × 0.36, 0.50 × 0.36). */
export const RIDER_DRAG_AREA = { upright: 1.1 * 0.51, racing: 0.88 * 0.36, drafting: 0.5 * 0.36 } as const;
export type RiderId = keyof typeof RIDER_DRAG_AREA;
/** Rider and bicycle, kg, and a rolling resistance coefficient inside the usual 0.003 to 0.006. */
export const RIDER_MASS = 85;
export const RIDER_ROLLING = 0.005;
export const rollingForce = RIDER_ROLLING * RIDER_MASS * g_SI;

/**
 * Air drag on the rider at road speed `v` with a headwind `wind` (negative for
 * a tailwind). It depends on the speed through the air, and pushes when the
 * wind is the faster of the two.
 */
export function riderDrag(v: number, wind: number, rider: RiderId): number {
  const air = v + wind;
  return Math.sign(air) * quadraticDrag(air, SEA_LEVEL_AIR.density, 1, RIDER_DRAG_AREA[rider]);
}

/** Power the rider must deliver to the road (W); never negative. */
export const riderPower = (v: number, wind: number, rider: RiderId): number =>
  Math.max(0, (riderDrag(v, wind, rider) + rollingForce) * v);

// ---------------------------------------------------------------------------
// Falling-ball viscometer
// ---------------------------------------------------------------------------

/** Density of the steel ball, kg/m³. */
export const BALL_DENSITY = 7800;
/** Distance between the two marks, m. */
export const MARK_GAP = 0.1;
/** Typical values near room temperature: density (kg/m³) and viscosity (Pa·s). */
export const LIQUIDS = {
  honey: { density: 1420, viscosity: 10 },
  glycerol: { density: 1260, viscosity: 1.41 },
  oliveOil: { density: 910, viscosity: 0.08 },
} as const;
export type LiquidId = keyof typeof LIQUIDS;

/** Terminal speed from Stokes' law: (ρ_s − ρ)·g·d²/(18η). */
export function stokesFallSpeed(diameter: number, liquid: LiquidId): number {
  const { density, viscosity } = LIQUIDS[liquid];
  return ((BALL_DENSITY - density) * g_SI * diameter ** 2) / (18 * viscosity);
}

/** Terminal speed with the measured drag of a sphere at every Reynolds number. */
export function ballFallSpeed(diameter: number, liquid: LiquidId): number {
  const { density, viscosity } = LIQUIDS[liquid];
  const weight = (Math.PI / 6) * diameter ** 3 * (BALL_DENSITY - density) * g_SI;
  let lo = 0;
  let hi = stokesFallSpeed(diameter, liquid);
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (sphereDrag(mid, diameter, density, viscosity) < weight) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Viscosity that Stokes' law gives for a ball seen to sink at `speed` (Pa·s). */
export function viscosityFromFall(speed: number, diameter: number, liquid: LiquidId): number {
  return ((BALL_DENSITY - LIQUIDS[liquid].density) * g_SI * diameter ** 2) / (18 * speed);
}

// ---------------------------------------------------------------------------
// Millikan's oil drop
// ---------------------------------------------------------------------------

/**
 * Drop No. 6 of Millikan's 1913 paper, Phys. Rev. 2, 109, Table IV. `slip` is
 * his correction A·l/a: a drop hardly larger than the free path of the air
 * molecules falls a little faster than Stokes' law says.
 */
export const MILLIKAN_DROP = {
  radius: 2.76e-6,
  oilDensity: 919.9,
  airDensity: 1.2,
  viscosity: 1.824e-5,
  slip: 0.874 * 0.034,
  plateGap: 0.016,
  voltage: 5085,
  /** Distance over which it was timed, m. */
  fallDistance: 0.01021,
} as const;

/** 1/(time to rise over the same distance), in 1/s, by number of charges, as printed there. */
export const MILLIKAN_RISES: readonly (readonly [number, number])[] = [
  [16, 0.002], [17, 0.007192], [18, 0.01254], [20, 0.02364], [21, 0.0287], [22, 0.03414], [24, 0.0447], [25, 0.05079],
];

/** Weight of the drop less the buoyancy of the air (N). */
export const dropWeight =
  (4 / 3) * Math.PI * MILLIKAN_DROP.radius ** 3 * (MILLIKAN_DROP.oilDensity - MILLIKAN_DROP.airDensity) * g_SI;

/** Speed the drop gets from a force `f`: Stokes' law with the slip correction. */
export const dropSpeed = (f: number): number =>
  (f * (1 + MILLIKAN_DROP.slip)) / stokesDrag(1, MILLIKAN_DROP.radius, MILLIKAN_DROP.viscosity);

/** Upward speed with the field on and `n` elementary charges; negative while it still sinks. */
export const dropRiseSpeed = (n: number): number =>
  dropSpeed((n * ELEMENTARY_CHARGE * MILLIKAN_DROP.voltage) / MILLIKAN_DROP.plateGap - dropWeight);

/** Charge of the drop from its two speeds, v_fall and v_rise (C). */
export const chargeFromSpeeds = (fall: number, rise: number): number =>
  (dropWeight * MILLIKAN_DROP.plateGap * (fall + rise)) / (MILLIKAN_DROP.voltage * fall);
