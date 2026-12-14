/**
 * Dark matter: the rotation curve of the galaxy NGC 3198, and a collision of
 * two galaxy clusters like the Bullet Cluster.
 */

/** G in kpc (km/s)² per solar mass. */
const G = 4.30091e-6;

// ---- Rotation curve of NGC 3198 ----

/**
 * NGC 3198 as published in the SPARC database (Lelli, McGaugh & Schombert
 * 2016), file NGC3198_rotmod.dat, at a distance of 13.8 Mpc. Columns: radius
 * (kpc), measured speed and its error (km/s), speed from the gas alone (km/s,
 * negative where the gas pulls outwards), speed from the stars alone for one
 * solar mass per solar luminosity (km/s), and brightness of the disc at 3.6 μm
 * (solar luminosities per square parsec).
 */
const NGC_3198: readonly (readonly [number, number, number, number, number, number])[] = [
  [0.32, 24.4, 35.9, 0, 63.28, 1084.92],
  [0.64, 43.3, 16.3, 0, 73.66, 590.57],
  [0.96, 45.5, 16.1, 0, 78.98, 410.97],
  [1.28, 58.5, 15.4, 0.35, 82.7, 329.34],
  [1.61, 68.8, 7.61, 0.15, 84.22, 268.62],
  [1.93, 76.9, 10.3, -0.05, 83.17, 247.67],
  [2.24, 82, 8.09, -0.47, 87.04, 227.56],
  [2.57, 86.9, 7.6, -0.95, 88.91, 205.02],
  [2.89, 97.6, 3.03, -1.43, 88.98, 200.2],
  [3.21, 100, 5.31, -1.14, 93.81, 208.58],
  [3.54, 107, 7.51, -0.39, 101.22, 208.47],
  [3.85, 113, 7.32, 0.36, 108.53, 196.07],
  [4.17, 117, 5.21, 1.52, 115.51, 179.96],
  [4.5, 119, 5.67, 3.07, 120.51, 164.19],
  [4.82, 127, 5.39, 4.63, 125.42, 150.99],
  [5.15, 132, 4.34, 6.02, 129.4, 138.08],
  [5.46, 134, 2.36, 7.16, 133.15, 126],
  [5.78, 137, 0.89, 8.31, 136.45, 113.63],
  [6.1, 140, 2.84, 9.46, 139.41, 101.19],
  [6.43, 142, 0.88, 10.61, 141.85, 86.52],
  [6.74, 144, 1.23, 11.77, 142.32, 70.23],
  [7.06, 146, 1.57, 12.87, 140.94, 57.67],
  [8.04, 147, 3, 16.39, 135.68, 40.74],
  [9.04, 148, 3, 20.03, 130.79, 31.83],
  [10.04, 152, 2, 23.68, 128.1, 26.64],
  [11.04, 155, 2, 27.08, 126.67, 21.02],
  [12.05, 156, 2, 30.11, 124.98, 15.42],
  [14.05, 157, 2, 34.48, 118.12, 6.42],
  [16.07, 153, 2, 36.43, 108.22, 2.95],
  [18.13, 153, 2, 37.76, 101.1, 2.39],
  [20.05, 154, 2, 39.83, 96.4, 1.44],
  [22.12, 153, 2, 40.92, 91.56, 0.72],
  [24.03, 150, 2, 41.77, 87.03, 0.28],
  [26.1, 149, 2, 43.71, 82.67, 0.16],
  [28.16, 148, 2, 45.41, 79.06, 0.08],
  [30.08, 146, 2, 45.29, 76.07, 0.04],
  [32.14, 147, 2, 44.56, 73.27, 0.02],
  [34.06, 148, 2, 44.81, 70.91, 0.01],
  [36.12, 148, 2, 45.9, 68.62, 0.01],
  [38.19, 149, 2, 46.75, 66.59, 0],
  [40.1, 150, 2, 47.48, 64.84, 0],
  [42.17, 150, 3, 48.93, 63.1, 0],
  [44.08, 149, 3, 47.84, 61.63, 0],
];

export interface SpeedPoint {
  r: number;
  v: number;
  error: number;
}

export const MEASURED: readonly SpeedPoint[] = NGC_3198.map(([r, v, error]) => ({ r, v, error }));
export const FIRST_RADIUS = MEASURED[0].r;
export const LAST_RADIUS = MEASURED[MEASURED.length - 1].r;

/** Solar masses per solar luminosity at 3.6 μm: the usual estimate for such stars. */
export const MASS_TO_LIGHT = 0.5;
/**
 * The halo that fits best with that estimate: density ∝ 1 / (r² + core²).
 * `speed` is the speed it gives far out (km/s), `core` its core radius (kpc).
 * Least squares over all 43 points, weighted by their errors.
 */
export const BEST_HALO = { speed: 143, core: 2.7 } as const;
/** Milgrom's acceleration, m/s². */
export const A0 = 1.2e-10;
/** One (km/s)²/kpc in m/s². */
const ACCELERATION_UNIT = 1e6 / 3.0857e19;

/** Squared speeds of gas and stars at a radius, straight between the points. */
function ordinary(r: number): { gas: number; stars: number } {
  let i = NGC_3198.findIndex((p) => p[0] >= r);
  if (i === -1) i = NGC_3198.length - 1;
  const b = NGC_3198[i];
  const a = NGC_3198[Math.max(0, i - 1)];
  const f = b[0] === a[0] ? 0 : Math.min(1, Math.max(0, (r - a[0]) / (b[0] - a[0])));
  const gas = a[3] + f * (b[3] - a[3]);
  const stars = a[4] + f * (b[4] - a[4]);
  return { gas: gas * Math.abs(gas), stars: stars * stars };
}

export interface Speeds {
  /** Speed if only stars and gas pulled, km/s. */
  starsGas: number;
  /** Speed if only the halo pulled, km/s. */
  halo: number;
  /** Speed with both. */
  total: number;
  /** Speed by Milgrom's rule (MOND) from stars and gas, without a halo. */
  mond: number;
  /** Share of the inward pull that comes from the halo, 0 to 1. */
  haloShare: number;
}

/**
 * Circular speeds in NGC 3198 at radius `r` (kpc).
 *
 * `stars` scales the mass of the stars and `halo` the mass of the halo; 1 is
 * the usual estimate and the best fit. Pulls add up, and the pull is v²/r, so
 * the squares of the speeds add up.
 */
export function speedsAt(r: number, stars: number, halo: number): Speeds {
  const parts = ordinary(r);
  const visible = Math.max(0, parts.gas + stars * MASS_TO_LIGHT * parts.stars);
  const { speed, core } = BEST_HALO;
  const dark = halo * speed * speed * (1 - (core / r) * Math.atan(r / core));
  const g = (visible / r) * ACCELERATION_UNIT;
  const mond = g > 0 ? visible / (1 - Math.exp(-Math.sqrt(g / A0))) : 0;
  const total = visible + dark;
  return {
    starsGas: Math.sqrt(visible),
    halo: Math.sqrt(dark),
    total: Math.sqrt(total),
    mond: Math.sqrt(mond),
    haloShare: total > 0 ? dark / total : 0,
  };
}

/** Mass (solar masses) that holds a circular orbit of speed `v` (km/s) at `r` (kpc), for a round mass. */
export function massInside(r: number, v: number): number {
  return (v * v * r) / G;
}

/** Radius (kpc) that holds a given share of the starlight, from the brightness column. */
export function radiusOfLight(share: number): number {
  let sum = 0;
  let before = { r: 0, s: NGC_3198[0][5] };
  const steps = NGC_3198.map(([r, , , , , s]) => {
    sum += (Math.PI * (r * r - before.r * before.r) * (s + before.s)) / 2;
    before = { r, s };
    return { r, sum };
  });
  const i = steps.findIndex((p) => p.sum >= share * sum);
  if (i <= 0) return steps[0].r;
  const a = steps[i - 1];
  const b = steps[i];
  return a.r + ((share * sum - a.sum) / (b.sum - a.sum)) * (b.r - a.r);
}

// ---- Two clusters of galaxies pass through each other ----

/**
 * Positions along the line of the crash, kpc, measured from the centre of mass.
 * 1 is the big cluster, 2 the small one, which comes in from the left.
 */
export interface CrashState {
  /** Million years from the moment the two centres pass each other. */
  time: number;
  /** Galaxies and dark matter. */
  big: number;
  small: number;
  /** Hot gas. */
  bigGas: number;
  smallGas: number;
}

/** km/s in kpc per million years. */
const KM_S = 1 / 977.79;
const STEP = 0.25;

/**
 * Two clusters of 1.5e15 and 1.5e14 solar masses fall together from rest far
 * apart (Springel & Farrar 2007). Galaxies and dark matter feel gravity only,
 * softened because a cluster is spread out. The two gas clouds also brake each
 * other while they overlap. The strength of that braking is set so that, when
 * the galaxies are 715 kpc apart as in the Bullet Cluster, both clouds trail
 * their galaxies by about the 190 kpc measured by Clowe et al. (2006).
 */
function runCrash(): CrashState[] {
  const gm = G * KM_S * KM_S;
  const [bigMass, smallMass] = [1.5e15, 1.5e14];
  const [bigSoft, smallSoft] = [500, 200];
  const soft = Math.hypot(bigSoft, smallSoft);
  const [drag, reach] = [0.0014, 150];
  const pull = (d: number, mass: number, s: number) => (-gm * mass * d) / Math.pow(d * d + s * s, 1.5);

  const start = 1000;
  const smallPart = bigMass / (bigMass + smallMass);
  const speed = Math.sqrt((2 * gm * (bigMass + smallMass)) / Math.hypot(start, soft));
  let x1 = (1 - smallPart) * start;
  let x2 = -smallPart * start;
  let v1 = -(1 - smallPart) * speed;
  let v2 = smallPart * speed;
  let [g1, g2, u1, u2] = [x1, x2, v1, v2];
  const states: CrashState[] = [{ time: 0, big: x1, small: x2, bigGas: g1, smallGas: g2 }];
  let passed = 0;
  for (let n = 1; x2 - x1 < GALAXY_GAP; n++) {
    const du = u2 - u1;
    const ram = drag * du * Math.abs(du) * Math.exp(-((g2 - g1) ** 2) / (2 * reach * reach));
    const a1 = pull(x1 - x2, smallMass, soft);
    const a2 = pull(x2 - x1, bigMass, soft);
    const b1 = pull(g1 - x1, bigMass, bigSoft) + pull(g1 - x2, smallMass, smallSoft) + ram;
    const b2 = pull(g2 - x2, smallMass, smallSoft) + pull(g2 - x1, bigMass, bigSoft) - ram;
    v1 += a1 * STEP;
    v2 += a2 * STEP;
    u1 += b1 * STEP;
    u2 += b2 * STEP;
    x1 += v1 * STEP;
    x2 += v2 * STEP;
    g1 += u1 * STEP;
    g2 += u2 * STEP;
    if (!passed && x2 >= x1) passed = n * STEP;
    states.push({ time: n * STEP, big: x1, small: x2, bigGas: g1, smallGas: g2 });
  }
  return states.map((s) => ({ ...s, time: s.time - passed }));
}

/** Distance between the two groups of galaxies as observed, kpc. */
export const GALAXY_GAP = 715;

const CRASH = runCrash();
export const CRASH_START = CRASH[0].time;
export const CRASH_END = CRASH[CRASH.length - 1].time;

/** The crash at a time in million years from the pass. */
export function crashAt(time: number): CrashState {
  const i = Math.min(CRASH.length - 1, Math.max(0, (time - CRASH_START) / STEP));
  const a = CRASH[Math.floor(i)];
  const b = CRASH[Math.ceil(i)];
  const f = i - Math.floor(i);
  const mix = (key: keyof CrashState) => a[key] + f * (b[key] - a[key]);
  return {
    time: mix("time"),
    big: mix("big"),
    small: mix("small"),
    bigGas: mix("bigGas"),
    smallGas: mix("smallGas"),
  };
}

/** Widths (standard deviation, kpc) of the round clouds, and their share of the ordinary mass. */
export const CLOUDS = {
  big: { mass: 1, gas: 240, rest: 240 },
  small: { mass: 0.1, gas: 85, rest: 100 },
} as const;
/** Gas outweighs the stars in a cluster several times over. */
const GAS_PART = 0.85;
/** Mass per area in the middle of the big gas cloud; the unit of `massMap`. */
const UNIT = GAS_PART / CLOUDS.big.gas ** 2;

export interface MassMap {
  gas: number;
  dark: number;
  /** Gas, galaxies and dark matter together: what lensing would show. */
  total: number;
}

function cloudMap(which: "big" | "small", dx: number, dxGas: number, y: number, ratio: number): MassMap {
  const { mass, gas: gasWidth, rest } = CLOUDS[which];
  const bump = (d: number, w: number) => Math.exp(-(d * d + y * y) / (2 * w * w)) / (w * w * UNIT);
  const gas = mass * GAS_PART * bump(dxGas, gasWidth);
  const other = mass * bump(dx, rest);
  const dark = ratio * other;
  return { gas, dark, total: gas + dark + (1 - GAS_PART) * other };
}

/** Mass per area at a point of the sky, with `ratio` times as much dark as ordinary matter. */
export function massMap(x: number, y: number, s: CrashState, ratio: number): MassMap {
  const a = cloudMap("big", x - s.big, x - s.bigGas, y, ratio);
  const b = cloudMap("small", x - s.small, x - s.smallGas, y, ratio);
  return { gas: a.gas + b.gas, dark: a.dark + b.dark, total: a.total + b.total };
}

/** The largest `total` in the run: both clusters on top of each other. */
export function mapTop(ratio: number): number {
  return cloudMap("big", 0, 0, 0, ratio).total + cloudMap("small", 0, 0, 0, ratio).total;
}

/**
 * Where the small cluster's own mass per area peaks, kpc, with the big
 * cluster's part taken away.
 */
export function smallPeak(s: CrashState, ratio: number): number {
  const lo = Math.min(s.small, s.smallGas);
  const hi = Math.max(s.small, s.smallGas);
  let best = { x: lo, m: -1 };
  for (let n = 0; n <= 200; n++) {
    const x = lo + (n / 200) * (hi - lo);
    const m = cloudMap("small", x - s.small, x - s.smallGas, 0, ratio).total;
    if (m > best.m) best = { x, m };
  }
  return best.x;
}
