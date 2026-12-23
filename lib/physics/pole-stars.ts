/**
 * Where the Earth's axis points among the stars over one turn of axial
 * precession.
 *
 * The pole comes from the long-term model of Vondrák, Capitaine and Wallace
 * (A&A 534, A22, 2011, with the 2012 corrigendum), as coded in the ERFA
 * library (`eraLtpequ`). It is good to arcseconds in historical times and to
 * a small part of a degree over the range used here. Nutation is not in it.
 *
 * Star positions and proper motions are from the Hipparcos catalogue
 * (ESA 1997, VizieR I/239). Proper motion is applied as a straight line in
 * space with no change of distance.
 *
 * Years are astronomical: 2000 is AD 2000, 0 is 1 BC, −2799 is 2800 BC.
 */

export type Vec3 = readonly [number, number, number];

const RAD = Math.PI / 180;
const ARCSEC = Math.PI / 648_000;
const MAS = ARCSEC / 1000;

/** First and last year of the figures: one whole turn of the axis. */
export const FIRST_YEAR = -11_000;
export const LAST_YEAR = 15_000;

/** Obliquity of the ecliptic at J2000, degrees. */
export const OBLIQUITY_J2000 = 84381.406 / 3600;

/** Polynomial part of X and Y, arcseconds, in powers of centuries from J2000. */
const X_POLY = [5453.282155, 0.4252841, -0.00037173, -0.000000152] as const;
const Y_POLY = [-73750.93035, -0.7675452, -0.00018725, 0.000000231] as const;

/** Period (centuries), then cos X, cos Y, sin X, sin Y amplitudes (arcseconds). */
const PERIODIC: readonly (readonly [number, number, number, number, number])[] = [
  [256.75, -819.940624, 75004.344875, 81491.287984, 1558.515853],
  [708.15, -8444.676815, 624.033993, 787.163481, 7774.939698],
  [274.2, 2600.009459, 1251.136893, 1251.296102, -2219.534038],
  [241.45, 2755.17563, -1102.212834, -1257.950837, -2523.969396],
  [2309, -167.659835, -2660.66498, -2966.79973, 247.850422],
  [492.2, 871.855056, 699.291817, 639.744522, -846.485643],
  [396.1, 44.769698, 153.16722, 131.600209, -1393.124055],
  [288.9, -512.313065, -950.865637, -445.040117, 368.526116],
  [231.1, -819.415595, 499.754645, 584.522874, 749.045012],
  [1610, -538.071099, -145.18821, -89.756563, 444.704518],
  [620, -189.793622, 558.116553, 524.42963, 235.934465],
  [157.87, -402.922932, -23.923029, -13.549067, 374.049623],
  [220.3, 179.516345, -165.405086, -210.157124, -171.33018],
  [1200, -9.814756, 9.344131, -44.919798, -22.899655],
];

/** Unit vector along the Earth's axis to the north, J2000 equatorial axes. */
export function poleVector(year: number): Vec3 {
  const t = (year - 2000) / 100;
  let x = X_POLY[0] + t * (X_POLY[1] + t * (X_POLY[2] + t * X_POLY[3]));
  let y = Y_POLY[0] + t * (Y_POLY[1] + t * (Y_POLY[2] + t * Y_POLY[3]));
  for (const [period, cx, cy, sx, sy] of PERIODIC) {
    const a = (2 * Math.PI * t) / period;
    const c = Math.cos(a);
    const s = Math.sin(a);
    x += c * cx + s * sx;
    y += c * cy + s * sy;
  }
  x *= ARCSEC;
  y *= ARCSEC;
  return [x, y, Math.sqrt(Math.max(0, 1 - x * x - y * y))];
}

/** Hipparcos number, RA and Dec (degrees, epoch 1991.25), proper motion in RA·cos Dec and Dec (mas/yr), V magnitude. */
export type StarRow = readonly [number, number, number, number, number, number];

/**
 * Every star brighter than magnitude 4.5 within 37° of the ecliptic pole, and
 * a few fainter ones that the constellation lines need.
 */
export const MAP_STARS: readonly StarRow[] = [
  [5372, 17.1840, 86.2571, 80.34, -11.36, 4.24],
  [9480, 30.4898, 70.9070, -54.46, -10.69, 4.49],
  [9598, 30.8591, 72.4212, -44, 22.51, 3.95],
  [11767, 37.9461, 89.2641, 44.22, -11.74, 1.97],
  [47193, 144.2723, 81.3264, -16.77, -15.95, 4.28],
  [56211, 172.8512, 69.3311, -41.14, -18.79, 3.82],
  [59774, 183.8560, 57.0326, 103.56, 7.81, 3.32],
  [61281, 188.3710, 69.7882, -58.14, 11.42, 3.85],
  [62956, 193.5068, 55.9598, 111.74, -8.99, 1.76],
  [65378, 200.9809, 54.9254, 121.23, -22.01, 2.23],
  [65477, 201.3059, 54.9880, 120.35, -16.94, 3.99],
  [67301, 206.8856, 49.3133, -121.23, -15.56, 1.85],
  [68756, 211.0976, 64.3758, -56.52, 17.19, 3.67],
  [69732, 214.0966, 46.0879, -187.42, 159.01, 4.18],
  [70497, 216.3001, 51.8517, -236.06, -399.07, 4.04],
  [70692, 216.8813, 75.6959, 8.71, 22.09, 4.25],
  [72607, 222.6766, 74.1555, -32.29, 11.91, 2.07],
  [73555, 225.4866, 40.3906, -40.2, -29.22, 3.49],
  [75097, 230.1823, 71.8340, -18.03, 17.68, 3],
  [75411, 231.1231, 37.3770, -147.68, 84.69, 4.31],
  [75458, 231.2324, 58.9660, -8.27, 17.3, 3.29],
  [77055, 236.0144, 77.7945, 20.07, -2.5, 4.29],
  [77512, 237.3987, 26.0685, -79.85, -63.78, 4.59],
  [77760, 238.1675, 42.4500, 438.97, 629.52, 4.6],
  [78527, 240.4738, 58.5644, -320.07, 334.96, 4.01],
  [79101, 242.1925, 44.9348, -25.98, 35.86, 4.23],
  [79822, 244.3771, 75.7547, -89.94, 257.8, 4.95],
  [79992, 244.9352, 46.3133, -13.15, 39.31, 3.91],
  [80331, 245.9979, 61.5141, -16.98, 56.68, 2.73],
  [81126, 248.5258, 42.4369, -9.03, 59.8, 4.2],
  [81693, 250.3228, 31.6019, -462.58, 345.05, 2.81],
  [81833, 250.7239, 38.9225, 35.58, -84.98, 3.48],
  [82080, 251.4923, 82.0373, 19.54, 4.67, 4.21],
  [83207, 255.0725, 30.9263, -47.68, 26.89, 3.92],
  [83895, 257.1968, 65.7146, -20.76, 19.15, 3.17],
  [84380, 258.7619, 36.8092, -27.35, 2.7, 3.16],
  [85112, 260.9207, 37.1459, -38.58, 9.19, 4.15],
  [85670, 262.6082, 52.3014, -15.59, 11.57, 2.79],
  [85822, 263.0537, 86.5863, 10.54, 53.97, 4.35],
  [85829, 263.0662, 55.1728, 143.71, 62.46, 4.86],
  [86414, 264.8662, 46.0063, -7.17, 3.97, 3.82],
  [87585, 268.3818, 56.8725, 93.65, 78.44, 3.73],
  [87808, 269.0632, 37.2505, 2.74, 7.24, 3.86],
  [87833, 269.1516, 51.4890, -8.52, -23.05, 2.24],
  [87998, 269.6256, 30.1893, -0.48, 3.23, 4.41],
  [89826, 274.9655, 36.0644, -16.14, 41.32, 4.33],
  [89908, 275.1893, 71.3377, -5.91, 35.79, 4.22],
  [89937, 275.2597, 72.7337, 531.08, -351.59, 3.55],
  [91262, 279.2341, 38.7830, 201.02, 287.46, 0.03],
  [91971, 281.1931, 37.6051, 29.26, 26.57, 4.34],
  [92420, 282.5200, 33.3627, 1.1, -4.46, 3.52],
  [92791, 283.6262, 36.8986, -6.73, 3.26, 4.22],
  [92862, 283.8337, 43.9459, 19.94, 80.6, 4.08],
  [93194, 284.7359, 32.6896, -2.76, 1.77, 3.25],
  [94376, 288.1381, 67.6613, 94.49, 92.3, 3.07],
  [94481, 288.4395, 39.1460, -1.59, -0.61, 4.43],
  [94648, 288.8887, 73.3552, -116.6, 104.25, 4.45],
  [94713, 289.0921, 38.1337, -0.49, 1.23, 4.35],
  [94779, 289.2755, 53.3682, 60.22, 122.93, 3.8],
  [95853, 292.4264, 51.7295, 20.92, 128.12, 3.76],
  [96441, 294.1106, 50.2205, -8.15, 262.98, 4.49],
  [97165, 296.2435, 45.1307, 43.22, 48.44, 2.86],
  [97433, 297.0426, 70.2678, 80.18, 39.02, 3.84],
  [98110, 299.0767, 35.0835, -34, -27.6, 3.89],
  [99255, 302.2222, 77.7114, 11.11, 23.72, 4.38],
  [99655, 303.3492, 56.5675, 60.85, 82.26, 4.28],
  [99675, 303.4079, 46.7413, 4.2, 1.87, 3.8],
  [99848, 303.8680, 47.7142, 3.88, 1.2, 3.96],
  [100453, 305.5571, 40.2567, 2.43, -0.93, 2.23],
  [101093, 307.3951, 62.9941, 45, -13.31, 4.21],
  [102098, 310.3580, 45.2803, 1.56, 1.55, 1.25],
  [102422, 311.3220, 61.8368, 86.08, 817.89, 3.41],
  [102488, 311.5518, 33.9695, 356.16, 330.28, 2.48],
  [103413, 314.2934, 41.1672, 8.51, -23.97, 3.94],
  [104060, 316.2327, 43.9279, 8.6, 0.35, 3.72],
  [105199, 319.6441, 62.5855, 149.91, 48.27, 2.45],
  [106032, 322.1649, 70.5607, 12.6, 8.73, 3.23],
  [106481, 323.4953, 45.5921, -24.48, -93.88, 3.98],
  [107259, 325.8769, 58.7801, 5.24, -2.88, 4.23],
  [107418, 326.3622, 61.1208, -3.08, -1.86, 4.25],
  [107533, 326.6984, 49.3096, 3.61, -1.86, 4.23],
  [108917, 330.9465, 64.6278, 214.46, 89.29, 4.26],
  [109492, 332.7136, 58.2012, 13.35, 4.49, 3.39],
  [109857, 333.7570, 57.0435, 476.45, 50, 4.18],
  [110538, 335.8902, 52.2295, -13.56, -186.37, 4.42],
  [110991, 337.2927, 58.4152, 16.47, 3.55, 4.07],
  [111169, 337.8224, 50.2824, 137.22, 17.15, 3.76],
  [112724, 342.4205, 66.2007, -66.1, -124.74, 3.5],
  [114222, 346.9743, 75.3876, 5.74, -35.1, 4.41],
  [116727, 354.8374, 77.6320, -48.85, 127.18, 3.21],
];

const BY_HIP = new Map(MAP_STARS.map((s) => [s[0], s]));

function starByHip(hip: number): StarRow {
  const star = BY_HIP.get(hip);
  if (!star) throw new Error(`pole-stars: no star HIP ${hip}`);
  return star;
}

/** The stars that come nearest to being a pole star in this cycle, in the order the pole meets them. */
export const POLE_STARS = [
  { id: "edasich", hip: 75458 },
  { id: "thuban", hip: 68756 },
  { id: "kochab", hip: 72607 },
  { id: "polaris", hip: 11767 },
  { id: "errai", hip: 116727 },
  { id: "alderamin", hip: 105199 },
  { id: "deneb", hip: 102098 },
  { id: "deltaCygni", hip: 97165 },
  { id: "vega", hip: 91262 },
] as const;

export type PoleStarId = (typeof POLE_STARS)[number]["id"];

/** Constellation outlines as chains of Hipparcos numbers: UMi, Dra, Cep, Cyg, Lyr. */
export const STAR_LINES: readonly (readonly number[])[] = [
  [11767, 85822, 82080, 77055, 72607, 75097, 79822, 77055],
  [56211, 61281, 68756, 75458, 78527, 80331, 83895, 89937, 97433, 94376, 87585, 87833, 85670, 85829, 87585],
  [105199, 106032, 116727, 112724, 109492, 105199],
  [106032, 112724],
  [102098, 100453, 98110],
  [94779, 95853, 97165, 100453, 102488],
  [91262, 91971, 92791, 93194, 92420, 91971],
];

/** Unit vector to a star in a given year, proper motion included. */
export function starVector(star: StarRow, year: number): Vec3 {
  const [, raDeg, decDeg, pmRa, pmDec] = star;
  const ra = raDeg * RAD;
  const dec = decDeg * RAD;
  const dt = (year - 1991.25) * MAS;
  const [cr, sr, cd, sd] = [Math.cos(ra), Math.sin(ra), Math.cos(dec), Math.sin(dec)];
  const x = cd * cr + dt * (-pmRa * sr - pmDec * sd * cr);
  const y = cd * sr + dt * (pmRa * cr - pmDec * sd * sr);
  const z = sd + dt * pmDec * cd;
  const n = Math.hypot(x, y, z);
  return [x / n, y / n, z / n];
}

/** Angle between two unit vectors, degrees. */
export function separation(a: Vec3, b: Vec3): number {
  const cross = Math.hypot(
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  );
  return Math.atan2(cross, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / RAD;
}

/** Angular distance of a pole star from the pole in a given year, degrees. */
export function poleDistance(id: PoleStarId, year: number): number {
  const { hip } = POLE_STARS.find((s) => s.id === id)!;
  return separation(starVector(starByHip(hip), year), poleVector(year));
}

/** The pole star nearest the pole in a given year. */
export function nearestPoleStar(
  year: number,
  ids: readonly PoleStarId[] = POLE_STARS.map((s) => s.id),
): { id: PoleStarId; distance: number } {
  let best: { id: PoleStarId; distance: number } | undefined;
  for (const id of ids) {
    const distance = poleDistance(id, year);
    if (!best || distance < best.distance) best = { id, distance };
  }
  if (!best) throw new Error("nearestPoleStar: no stars given");
  return best;
}

export interface SkyPoint {
  /** Degrees to the right and up, as the sky is seen from the Earth. */
  x: number;
  y: number;
}

/**
 * Flat map centred on the pole of the ecliptic of J2000. Distance from the
 * centre is the true angle in degrees, and today's celestial pole is straight
 * up. It is the view from inside the sky, so the pole moves anticlockwise.
 */
export function skyMap(v: Vec3): SkyPoint {
  const c = Math.cos(OBLIQUITY_J2000 * RAD);
  const s = Math.sin(OBLIQUITY_J2000 * RAD);
  // To ecliptic axes: x to the equinox, y 90° on, z to the ecliptic pole.
  const x = v[0];
  const y = v[1] * c + v[2] * s;
  const z = v[2] * c - v[1] * s;
  const across = Math.hypot(x, y);
  if (across < 1e-12) return { x: 0, y: 0 };
  const r = Math.atan2(across, z) / RAD;
  return { x: (-x / across) * r, y: (y / across) * r };
}

export const poleOnMap = (year: number): SkyPoint => skyMap(poleVector(year));

export const starOnMap = (hip: number, year: number): SkyPoint =>
  skyMap(starVector(starByHip(hip), year));

export interface AroundPole {
  hip: number;
  mag: number;
  /** Distance from the celestial pole, degrees: the radius of the star's daily circle. */
  radius: number;
  /** Direction from the pole, radians, anticlockwise from straight up as seen from the Earth. */
  angle: number;
}

/**
 * The stars within `field` degrees of the celestial pole in a given year.
 * "Up" is the direction away from the ecliptic pole. Seen from the Earth,
 * every star goes round the pole anticlockwise, 15° in an hour.
 */
export function starsAroundPole(year: number, field: number): AroundPole[] {
  const p = poleVector(year);
  const e: Vec3 = [0, -Math.sin(OBLIQUITY_J2000 * RAD), Math.cos(OBLIQUITY_J2000 * RAD)];
  const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const along = dot(e, p);
  const raw: Vec3 = [along * p[0] - e[0], along * p[1] - e[1], along * p[2] - e[2]];
  const n = Math.hypot(...raw);
  const up: Vec3 = [raw[0] / n, raw[1] / n, raw[2] / n];
  // Looking along p with `up` upwards, right is p × up.
  const right: Vec3 = [
    p[1] * up[2] - p[2] * up[1],
    p[2] * up[0] - p[0] * up[2],
    p[0] * up[1] - p[1] * up[0],
  ];
  return MAP_STARS.flatMap((star) => {
    const v = starVector(star, year);
    const radius = separation(v, p);
    if (radius > field) return [];
    return [{ hip: star[0], mag: star[5], radius, angle: Math.atan2(-dot(v, right), dot(v, up)) }];
  });
}

/** A year as BC or AD, rounded to `step` years. There is no year 0. */
export function calendarYear(year: number, step = 10): { era: "bc" | "ad"; year: number } {
  const rounded = Math.round(year / step) * step;
  return rounded > 0 ? { era: "ad", year: rounded } : { era: "bc", year: Math.max(1, -rounded) };
}
