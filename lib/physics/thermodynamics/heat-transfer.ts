/**
 * FIG.04 HOW HEAT TRAVELS — conduction, contact, convection, radiation and
 * cooling. Pure TypeScript, SI units; temperatures are in kelvin unless a
 * name ends in `C`. React-free, mirrored on iOS.
 *
 * Data sources (opened 2026-12-27):
 *  - k: engineeringtoolbox.com/thermal-conductivity-d_429.html (glass, brick,
 *    softwood, cork board, expanded polystyrene, air) and
 *    en.wikipedia.org/wiki/List_of_thermal_conductivities (copper, aluminium,
 *    carbon steel: values inside the ranges listed there).
 *  - c: engineeringtoolbox.com/specific-heat-solids-d_154.html; aluminium and
 *    copper from the branch charter (0.897 and 0.385 J/(g·K)). Pine: 2500 is the
 *    table's white pine; other tables give 1200 to 2900 for wood.
 *  - ρ: engineeringtoolbox.com/density-solids-d_1265.html and wood-density-d_40.html.
 *  - skin effusivity and the contact formula: en.wikipedia.org/wiki/Thermal_effusivity.
 *  - air at 300 K: engineeringtoolbox.com/dry-air-properties-d_973.html.
 *  - water at 20 °C: engineeringtoolbox.com (viscosity d_596, expansion d_315,
 *    diffusivity interpolated between 280 K and 300 K in d_2099).
 *  - convection correlations: en.wikipedia.org/wiki/Nusselt_number and
 *    /wiki/Combined_forced_and_natural_convection; critical Rayleigh number:
 *    /wiki/Rayleigh–Bénard_convection.
 *  - surface resistances of a wall: en.wikipedia.org/wiki/Thermal_transmittance.
 */

import { STEFAN_BOLTZMANN, g_SI } from "@/lib/physics/constants";

export { STEFAN_BOLTZMANN };

const KELVIN_OFFSET = 273.15;

// ── Materials ───────────────────────────────────────────────────────────────

export interface ThermalMaterial {
  /** Thermal conductivity, W/(m·K). */
  k: number;
  /** Density, kg/m³. */
  rho: number;
  /** Specific heat capacity, J/(kg·K). */
  c: number;
}

export type ThermalMaterialKey =
  | "copper"
  | "aluminium"
  | "steel"
  | "glass"
  | "brick"
  | "wood"
  | "cork"
  | "polystyrene";

/** Room-temperature values; real samples vary by tens of percent. */
export const THERMAL_MATERIALS: Readonly<Record<ThermalMaterialKey, ThermalMaterial>> = {
  copper: { k: 401, rho: 8960, c: 385 },
  aluminium: { k: 237, rho: 2700, c: 897 },
  steel: { k: 45, rho: 7820, c: 490 },
  glass: { k: 0.96, rho: 2500, c: 840 },
  brick: { k: 0.8, rho: 1900, c: 900 },
  wood: { k: 0.12, rho: 510, c: 2500 },
  cork: { k: 0.043, rho: 225, c: 1900 },
  polystyrene: { k: 0.033, rho: 25, c: 1300 },
};

/** Thermal effusivity e = √(kρc), W·s^½/(m²·K). */
export function effusivity(m: ThermalMaterial): number {
  return Math.sqrt(m.k * m.rho * m.c);
}

/** Thermal diffusivity α = k/(ρc), m²/s. */
export function diffusivity(m: ThermalMaterial): number {
  return m.k / (m.rho * m.c);
}

/** Effusivity of human skin, W·s^½/(m²·K). */
export const SKIN_EFFUSIVITY = 1000;
/** Diffusivity taken for skin: that of water at 300 K, m²/s (an assumption; skin is mostly water). */
export const SKIN_DIFFUSIVITY = 1.465e-7;
/** Surface temperature taken for the skin of a hand, °C. */
export const SKIN_TEMPERATURE_C = 33;

// ── Conduction ──────────────────────────────────────────────────────────────

/** Fourier's law in one dimension: q = −k dT/dx, W/m². */
export function fourierFlux(k: number, dTdx: number): number {
  return -k * dTdx;
}

/** Power through a slab: P = kAΔT/d, W. ΔT is hot side minus cold side. */
export function slabPower(k: number, area: number, deltaT: number, thickness: number): number {
  if (thickness <= 0) throw new RangeError("thickness must be positive");
  return (k * area * deltaT) / thickness;
}

/** Thermal resistance of a slab, R = d/(kA), K/W. */
export function slabResistance(thickness: number, k: number, area = 1): number {
  if (k <= 0 || area <= 0) throw new RangeError("k and area must be positive");
  return thickness / (k * area);
}

/** Resistances in series add. */
export function seriesResistance(resistances: readonly number[]): number {
  return resistances.reduce((sum, r) => sum + r, 0);
}

/** Surface (air film) resistances of a building wall for 1 m², m²·K/W. */
export const SURFACE_RESISTANCE_INSIDE = 0.13;
export const SURFACE_RESISTANCE_OUTSIDE = 0.04;

export interface SeriesProfile {
  /** Heat flow, W (W/m² when the resistances are for 1 m²). Positive from the first side to the last. */
  power: number;
  /** Temperatures at the n + 1 boundaries of the n resistances, same unit as the inputs. */
  temperatures: number[];
  total: number;
}

/**
 * Steady flow through resistances in series between `tFirst` and `tLast`.
 * The same power crosses every layer, so each layer's temperature drop is its
 * share of the total resistance.
 */
export function seriesProfile(resistances: readonly number[], tFirst: number, tLast: number): SeriesProfile {
  const total = seriesResistance(resistances);
  if (total <= 0) throw new RangeError("total resistance must be positive");
  const power = (tFirst - tLast) / total;
  const temperatures = [tFirst];
  let t = tFirst;
  for (const r of resistances) {
    t -= power * r;
    temperatures.push(t);
  }
  temperatures[temperatures.length - 1] = tLast;
  return { power, temperatures, total };
}

// ── Contact of two bodies ───────────────────────────────────────────────────

/**
 * Temperature of the interface when two thick bodies at T₁ and T₂ touch:
 * T_c = (e₁T₁ + e₂T₂)/(e₁ + e₂). It is reached at once and stays, for as
 * long as each body is thick compared with the depth the heat has reached.
 */
export function contactTemperature(t1: number, e1: number, t2: number, e2: number): number {
  return (e1 * t1 + e2 * t2) / (e1 + e2);
}

/** Heat flux across the interface at time t after contact, W/m², from body 1 to body 2. */
export function contactFlux(t1: number, e1: number, t2: number, e2: number, time: number): number {
  if (time <= 0) throw new RangeError("time must be positive");
  return ((e1 * e2) / (e1 + e2)) * (t1 - t2) / Math.sqrt(Math.PI * time);
}

/** Energy that has crossed the interface by time t, J/m², from body 1 to body 2. */
export function contactEnergy(t1: number, e1: number, t2: number, e2: number, time: number): number {
  return ((2 * e1 * e2) / (e1 + e2)) * (t1 - t2) * Math.sqrt(Math.max(0, time) / Math.PI);
}

/** Error function, Abramowitz and Stegun 7.1.26 (absolute error below 1.5 × 10⁻⁷). */
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const poly = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  return sign * (1 - poly * Math.exp(-ax * ax));
}

/**
 * Temperature at depth x inside a thick body, a time t after its surface was
 * set to `tSurface`: T = T_s + (T_initial − T_s) erf(x / 2√(αt)).
 */
export function contactProfile(tInitial: number, tSurface: number, alpha: number, depth: number, time: number): number {
  if (time <= 0) return depth > 0 ? tInitial : tSurface;
  return tSurface + (tInitial - tSurface) * erf(depth / (2 * Math.sqrt(alpha * time)));
}

/** Depth the change has reached, √(αt), m. */
export function diffusionDepth(alpha: number, time: number): number {
  return Math.sqrt(alpha * Math.max(0, time));
}

// ── Radiation ───────────────────────────────────────────────────────────────

/** Power radiated by a surface, P = εσAT⁴, W. */
export function radiatedPower(emissivity: number, area: number, t: number): number {
  return emissivity * STEFAN_BOLTZMANN * area * t ** 4;
}

/** Net power a surface at T loses to surroundings at T₀: P = εσA(T⁴ − T₀⁴), W. */
export function netRadiation(emissivity: number, area: number, t: number, t0: number): number {
  return emissivity * STEFAN_BOLTZMANN * area * (t ** 4 - t0 ** 4);
}

/**
 * Radiation written as h_r(T − T₀): h_r = εσ(T² + T₀²)(T + T₀), W/(m²·K).
 * Exact; for a small difference it tends to 4εσT³.
 */
export function radiationCoefficient(emissivity: number, t: number, t0: number): number {
  return emissivity * STEFAN_BOLTZMANN * (t * t + t0 * t0) * (t + t0);
}

// ── Convection ──────────────────────────────────────────────────────────────

/** Dry air at 300 K and 1 atm. */
export const AIR_300K = { k: 0.02624, nu: 1.568e-5, alpha: 2.218e-5, prandtl: 0.707 } as const;

/** Water at 20 °C. */
export const WATER_20C = { beta: 2.07e-4, nu: 1.0035e-6, alpha: 1.43e-7 } as const;

/** Rayleigh number Ra = gβΔT L³/(να). */
export function rayleighNumber(g: number, beta: number, deltaT: number, length: number, nu: number, alpha: number): number {
  return (g * beta * Math.abs(deltaT) * length ** 3) / (nu * alpha);
}

/** Rayleigh number at which a layer between two rigid plates, heated from below, starts to convect. */
export const RAYLEIGH_CRITICAL = 1708;

/** Rayleigh number of a layer of water of the given depth with ΔT across it. */
export function waterLayerRayleigh(deltaT: number, depth: number, g: number = g_SI): number {
  return rayleighNumber(g, WATER_20C.beta, deltaT, depth, WATER_20C.nu, WATER_20C.alpha);
}

/** Temperature difference at which a water layer of this depth starts to convect, K. */
export function waterLayerOnsetDeltaT(depth: number, g: number = g_SI): number {
  if (g <= 0) return Infinity;
  return (RAYLEIGH_CRITICAL * WATER_20C.nu * WATER_20C.alpha) / (g * WATER_20C.beta * depth ** 3);
}

/**
 * Relative speed of the rolls in the convection figure: zero up to the
 * critical Rayleigh number, then growing as √(Ra/Ra_c − 1). A drawing aid for
 * the schematic figure, not a computed velocity.
 */
export function rollAmplitude(rayleigh: number): number {
  return rayleigh <= RAYLEIGH_CRITICAL ? 0 : Math.sqrt(rayleigh / RAYLEIGH_CRITICAL - 1);
}

/**
 * Velocity of a unit-strength roll pattern in a layer of depth 1, with rolls
 * of width `rollWidth`: the flow of the stream function
 * ψ = sin(πx/w) sin(πz). Neighbouring rolls turn opposite ways, and nothing
 * crosses the plates (z = 0 and z = 1).
 */
export function rollVelocity(x: number, z: number, rollWidth = 1): { vx: number; vz: number } {
  const a = (Math.PI * x) / rollWidth;
  const b = Math.PI * z;
  return {
    vx: Math.PI * Math.sin(a) * Math.cos(b),
    vz: -(Math.PI / rollWidth) * Math.cos(a) * Math.sin(b),
  };
}

/**
 * Natural convection of air on a vertical wall of height L, W/(m²·K).
 * Churchill and Chu, laminar: Nu = 0.68 + 0.67 Ra^¼ / [1 + (0.492/Pr)^(9/16)]^(4/9).
 * β = 1/T_film for a gas; the other air properties are those at 300 K.
 */
export function naturalConvectionAir(deltaT: number, height: number, tFilm: number, g: number = g_SI): number {
  const ra = rayleighNumber(g, 1 / tFilm, deltaT, height, AIR_300K.nu, AIR_300K.alpha);
  const denom = (1 + (0.492 / AIR_300K.prandtl) ** (9 / 16)) ** (4 / 9);
  const nu = 0.68 + (0.67 * ra ** 0.25) / denom;
  return (nu * AIR_300K.k) / height;
}

/**
 * Forced convection of air along a surface of length L at speed v, W/(m²·K).
 * Laminar flat plate: Nu = 0.664 Re^½ Pr^⅓.
 */
export function forcedConvectionAir(speed: number, length: number): number {
  if (speed <= 0) return 0;
  const re = (speed * length) / AIR_300K.nu;
  return (0.664 * Math.sqrt(re) * Math.cbrt(AIR_300K.prandtl) * AIR_300K.k) / length;
}

/** Natural and forced convection together: h = (h_n^n + h_f^n)^(1/n), n = 3.2. */
export function combinedConvection(natural: number, forced: number, n = 3.2): number {
  return (natural ** n + forced ** n) ** (1 / n);
}

// ── Newton's law of cooling ─────────────────────────────────────────────────

/** T(t) = T_env + (T₀ − T_env) e^(−t/τ). Any one temperature unit. */
export function newtonCooling(t0: number, tEnv: number, tau: number, time: number): number {
  return tEnv + (t0 - tEnv) * Math.exp(-time / tau);
}

/** Time constant of a body that loses heat as hA(T − T_env): τ = mc/(hA), s. */
export function coolingTimeConstant(mass: number, c: number, h: number, area: number): number {
  return (mass * c) / (h * area);
}

// ── A cup of tea with a lid ─────────────────────────────────────────────────

/** The cup of FIG.04d: 250 g of water in a cylinder, lid on, standing on a cork mat. */
export const CUP = {
  waterMass: 0.25,
  /** J/(kg·K), liquid water (charter §3). */
  c: 4186,
  radius: 0.0375,
  height: 0.09,
  matK: THERMAL_MATERIALS.cork.k,
  matThickness: 0.005,
} as const;

/** Wall plus lid: the surface that faces the air, m². */
export const CUP_AIR_AREA = 2 * Math.PI * CUP.radius * CUP.height + Math.PI * CUP.radius ** 2;
/** The base, which stands on the mat, m². */
export const CUP_BASE_AREA = Math.PI * CUP.radius ** 2;
export const CUP_HEAT_CAPACITY = CUP.waterMass * CUP.c;

export interface CupConditions {
  /** Room (air, walls and table) temperature, °C. */
  roomC: number;
  /** Emissivity of the cup's outer surface, 0 to 1. */
  emissivity: number;
  /** Speed of the air past the cup, m/s; 0 is still air. */
  airSpeed: number;
}

export interface CupLosses {
  conduction: number;
  convection: number;
  radiation: number;
  total: number;
  /** Convection coefficient in use, W/(m²·K). */
  h: number;
}

/**
 * The three heat flows out of the cup, W, when the tea is at `teaC`. The wall
 * is taken to be at the tea's temperature. All three are zero when the tea is
 * at room temperature and negative (inward) below it.
 */
export function cupLosses(teaC: number, cond: CupConditions): CupLosses {
  const dT = teaC - cond.roomC;
  const t = teaC + KELVIN_OFFSET;
  const t0 = cond.roomC + KELVIN_OFFSET;
  const natural = dT === 0 ? 0 : naturalConvectionAir(dT, CUP.height, (t + t0) / 2);
  const forced = forcedConvectionAir(cond.airSpeed, CUP.height);
  const h = combinedConvection(natural, forced);
  const convection = h * CUP_AIR_AREA * dT;
  const radiation = netRadiation(cond.emissivity, CUP_AIR_AREA, t, t0);
  const conduction = slabPower(CUP.matK, CUP_BASE_AREA, dT, CUP.matThickness);
  return { conduction, convection, radiation, total: conduction + convection + radiation, h };
}

export interface CupRun {
  /** Seconds between samples. */
  dt: number;
  /** Tea temperature at each sample, °C. */
  tea: number[];
  /** Energy lost so far through each route, J. */
  conduction: number[];
  convection: number[];
  radiation: number[];
  /** Rate constant of the exponential that has the same initial slope, 1/s. */
  newtonRate: number;
}

/**
 * The cup cooling from `startC` for `duration` seconds, by fourth-order
 * Runge–Kutta on m c dT/dt = −P(T). The result does not depend on a frame rate.
 */
export function cupCoolingRun(startC: number, cond: CupConditions, duration: number, steps = 540): CupRun {
  const dt = duration / steps;
  const rate = (T: number) => cupLosses(T, cond);
  const tea = [startC];
  const conduction = [0];
  const convection = [0];
  const radiation = [0];
  let T = startC;
  let eCond = 0;
  let eConv = 0;
  let eRad = 0;
  for (let i = 0; i < steps; i++) {
    const k1 = rate(T);
    const k2 = rate(T - (0.5 * dt * k1.total) / CUP_HEAT_CAPACITY);
    const k3 = rate(T - (0.5 * dt * k2.total) / CUP_HEAT_CAPACITY);
    const k4 = rate(T - (dt * k3.total) / CUP_HEAT_CAPACITY);
    const mix = (pick: (l: CupLosses) => number) => (dt * (pick(k1) + 2 * pick(k2) + 2 * pick(k3) + pick(k4))) / 6;
    T -= mix((l) => l.total) / CUP_HEAT_CAPACITY;
    eCond += mix((l) => l.conduction);
    eConv += mix((l) => l.convection);
    eRad += mix((l) => l.radiation);
    tea.push(T);
    conduction.push(eCond);
    convection.push(eConv);
    radiation.push(eRad);
  }
  const dT0 = startC - cond.roomC;
  const newtonRate = dT0 === 0 ? 0 : cupLosses(startC, cond).total / (CUP_HEAT_CAPACITY * dT0);
  return { dt, tea, conduction, convection, radiation, newtonRate };
}

/** Linear interpolation in a sampled run. */
export function sampleRun(values: readonly number[], dt: number, time: number): number {
  const x = Math.min(values.length - 1, Math.max(0, time / dt));
  const i = Math.min(values.length - 2, Math.floor(x));
  return values[i] + (values[i + 1] - values[i]) * (x - i);
}
