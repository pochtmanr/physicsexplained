/**
 * The acceleration of free fall on, above and inside the Earth, for the
 * dictionary article on gravitational acceleration. SI units.
 *
 * On the ground: the WGS 84 normal gravity formula (Somigliana's), which
 * includes the Earth's rotation and flattening. Inside: the density of the
 * Preliminary Reference Earth Model (Dziewonski and Anderson 1981), a round
 * Earth that does not turn.
 */
import { EARTH_RADIUS_M, GM_EARTH_SI, G_SI, g_SI } from "./constants";
import { EARTH_EQUATOR_RADIUS_M } from "./earth-rotation";

const RAD = Math.PI / 180;

// ── WGS 84 normal gravity ──────────────────────────────────────────────────

/** Normal gravity at the equator and the poles, m/s² (WGS 84). */
export const EQUATOR_GRAVITY = 9.7803253359;
export const POLE_GRAVITY = 9.8321849378;
const SOMIGLIANA_K = 0.00193185265241;
const ECCENTRICITY_SQUARED = 0.00669437999014;
const FLATTENING = 1 / 298.257223563;
/** ω²a²b/GM: the strength of the rotation. */
const M_ROTATION = 0.00344978650684;

/** g at sea level, m/s². */
export function normalGravity(latitudeDeg: number): number {
  const s2 = Math.sin(latitudeDeg * RAD) ** 2;
  return (EQUATOR_GRAVITY * (1 + SOMIGLIANA_K * s2)) / Math.sqrt(1 - ECCENTRICITY_SQUARED * s2);
}

/** g at a height in open air, m/s². Second order in h/a: good for mountains and aircraft. */
export function normalGravityAt(latitudeDeg: number, heightM: number): number {
  const s2 = Math.sin(latitudeDeg * RAD) ** 2;
  const x = heightM / EARTH_EQUATOR_RADIUS_M;
  return (
    normalGravity(latitudeDeg) *
    (1 - 2 * (1 + FLATTENING + M_ROTATION - 2 * FLATTENING * s2) * x + 3 * x * x)
  );
}

/** Seconds a day that a pendulum clock set right where g is `gSet` gains (+) or loses (−) at `g`. */
export function clockDrift(g: number, gSet: number): number {
  return 86400 * (Math.sqrt(g / gSet) - 1);
}

// ── Inside and above a round Earth ─────────────────────────────────────────

/** Radius used by PREM, m. */
export const PREM_RADIUS_M = 6.371e6;
/** Outer edge of each shell (km) and its density polynomial in x = r/R, g/cm³. */
const PREM: readonly { to: number; rho: readonly number[] }[] = [
  { to: 1221.5, rho: [13.0885, 0, -8.8381] },
  { to: 3480, rho: [12.5815, -1.2638, -3.6426, -5.5281] },
  { to: 5701, rho: [7.9565, -6.4761, 5.5283, -3.0807] },
  { to: 5771, rho: [5.3197, -1.4836] },
  { to: 5971, rho: [11.2494, -8.0298] },
  { to: 6151, rho: [7.1089, -3.8045] },
  { to: 6346.6, rho: [2.691, 0.6924] },
  { to: 6356, rho: [2.9] },
  { to: 6368, rho: [2.6] },
  { to: 6371, rho: [1.02] },
];
/** Radius of the core, where gravity is strongest, m. */
export const CORE_RADIUS_M = 3.48e6;

/** Mass inside radius r, kg: ∫4πr²ρ dr, term by term. */
export function massInside(r: number): number {
  const xEnd = Math.min(1, Math.max(0, r / PREM_RADIUS_M));
  let from = 0;
  let sum = 0;
  for (const shell of PREM) {
    const to = Math.min(xEnd, (shell.to * 1000) / PREM_RADIUS_M);
    if (to <= from) break;
    shell.rho.forEach((c, n) => {
      sum += (c * (to ** (n + 3) - from ** (n + 3))) / (n + 3);
    });
    from = to;
  }
  return 4 * Math.PI * PREM_RADIUS_M ** 3 * 1000 * sum;
}

/** The mass of the whole model, kg. */
export const PREM_MASS = massInside(PREM_RADIUS_M);

/** g at distance r from the centre, m/s²: layered Earth inside, GM/r² outside. */
export function gravityAtRadius(r: number): number {
  if (r <= 0) return 0;
  // GM is known far better than G, so the mass enters as a share of the whole.
  return (GM_EARTH_SI * (massInside(r) / PREM_MASS)) / (r * r);
}

/** The same for an Earth of one density throughout: a straight line from the centre. */
export function gravityUniformEarth(r: number): number {
  const R = PREM_RADIUS_M;
  return r < R ? (GM_EARTH_SI * r) / R ** 3 : GM_EARTH_SI / (r * r);
}

/** Mass a sphere needs for a surface gravity g at radius r, kg. */
export function massFromGravity(g: number, r: number = EARTH_RADIUS_M): number {
  return (g * r * r) / G_SI;
}

export const STANDARD_GRAVITY = g_SI;
