/**
 * Maths of the four figures of FIG.26 (critical phenomena and universality).
 *
 * 1. Carbon dioxide near its critical point in real units: correlation length,
 *    light lost by scattering, lifetime of a density patch, sag under gravity.
 * 2. Saturation densities of ten fluids from the NIST Chemistry WebBook, and a
 *    straight-line fit on logarithmic axes.
 * 3. Landau's free energy with one or two wells.
 *
 * The exponents and the toy renormalisation map are in critical.ts. React-free.
 */
import { BOLTZMANN_CONSTANT, g_SI } from "@/lib/physics/constants";
import { ISING_3D, correlationLength, susceptibility } from "./critical";
import { createRng } from "./random";

// ── Carbon dioxide near its critical point ──────────────────────────────────

/**
 * Critical constants: NIST (Span and Wagner). Γ and ξ₀ above T_c on the
 * critical isochore: Huber et al., J. Phys. Chem. Ref. Data 45, 013102 (2016),
 * §3.3.1. Refractive index of the gas: 1.000449 at 0 °C and 1 atm.
 */
export const CO2_CRITICAL = {
  tcK: 304.1282,
  pcPa: 7.3773e6,
  rhoC: 467.6,
  /** Amplitude Γ of κ_T·P_c = Γ|t|^−γ above T_c. */
  gammaAmplitude: 0.052,
  /** Amplitude ξ₀ of the correlation length above T_c, m. */
  xi0: 1.5e-10,
  /** Amplitude B of (ρ_liq − ρ_gas)/ρ_c = B(−t)^β, set to the NIST densities 1 to 10 K below T_c. */
  gapAmplitude: 3.57,
  /** Viscosity near the critical density, Pa·s (NIST: 28 µPa·s at 398 kg/m³). */
  viscosity: 3.3e-5,
} as const;

/** Universal amplitude ratios of the 3D Ising class, above over below T_c (Pelissetto and Vicari 2002, table 11). */
export const XI_RATIO = 1.96;
export const CHI_RATIO = 4.76;

/** Molar volume at 0 °C and 1 atm, m³/mol, of CO₂; molar mass, kg/mol. */
const CO2_MOLAR_VOLUME = 0.02226;
const CO2_MOLAR_MASS = 0.04401;
/** Molar refractivity from the index of the thin gas, m³/mol. */
const CO2_REFRACTIVITY = (2 / 3) * 4.49e-4 * CO2_MOLAR_VOLUME;

/** Dielectric constant of CO₂ at density ρ, by Lorentz and Lorenz. */
export function co2Permittivity(rho: number): number {
  const x = (CO2_REFRACTIVITY * rho) / CO2_MOLAR_MASS;
  return (1 + 2 * x) / (1 - x);
}

/** Correlation length of CO₂, m; t < 0 is below T_c, where it is 1.96 times shorter. */
export function co2CorrelationLength(t: number): number {
  return correlationLength(t, ISING_3D.nu, CO2_CRITICAL.xi0 / (t < 0 ? XI_RATIO : 1));
}

/** Isothermal compressibility of CO₂ at the critical density (of each phase below T_c), 1/Pa. */
export function co2Compressibility(t: number): number {
  const amplitude = CO2_CRITICAL.gammaAmplitude / (t < 0 ? CHI_RATIO : 1);
  return susceptibility(t, ISING_3D.gamma, amplitude) / CO2_CRITICAL.pcPa;
}

/**
 * Puglielli and Ford's integral of Ornstein–Zernike scattering over all
 * angles, with α = 2(2πnξ/λ₀)². It is 8/3 when ξ is far below the wavelength.
 */
export function scatteringIntegral(alpha: number): number {
  if (alpha < 1e-2) return 8 / 3 - (8 / 3) * alpha;
  return ((2 * alpha * alpha + 2 * alpha + 1) / alpha ** 3) * Math.log(1 + 2 * alpha) - (2 * (1 + alpha)) / alpha ** 2;
}

/**
 * Light lost to single scattering per metre, 1/m (Einstein 1910 with the
 * Ornstein–Zernike correction). `wavelength` is the vacuum wavelength, m.
 */
export function co2Turbidity(t: number, wavelength = 550e-9): number {
  const eps = co2Permittivity(CO2_CRITICAL.rhoC);
  const slope = ((eps - 1) * (eps + 2)) / 3; // ρ ∂ε/∂ρ
  const T = CO2_CRITICAL.tcK * (1 + t);
  const alpha = 2 * eps * ((2 * Math.PI * co2CorrelationLength(t)) / wavelength) ** 2;
  return (
    (Math.PI ** 3 / wavelength ** 4) *
    slope ** 2 *
    BOLTZMANN_CONSTANT *
    T *
    co2Compressibility(t) *
    scatteringIntegral(alpha)
  );
}

/** Share of a beam that is scattered out of it on a path of `length` metres. */
export const scatteredShare = (turbidity: number, length = 0.01) => 1 - Math.exp(-turbidity * length);

/** How long a patch of size ξ lasts: ξ²/D with D = k_BT/(6πηξ), s. */
export function patchLifetime(t: number): number {
  const xi = co2CorrelationLength(t);
  return (6 * Math.PI * CO2_CRITICAL.viscosity * xi ** 3) / (BOLTZMANN_CONSTANT * CO2_CRITICAL.tcK * (1 + t));
}

/** Relative rise of the density over a height h caused by the fluid's own weight, ρghκ_T (valid while small). */
export const gravitySag = (t: number, height = 0.01) => CO2_CRITICAL.rhoC * g_SI * height * co2Compressibility(t);

/** ρ_liq − ρ_gas of CO₂ close to T_c, kg/m³; 0 above it. */
export const co2Gap = (t: number) =>
  t >= 0 ? 0 : CO2_CRITICAL.rhoC * CO2_CRITICAL.gapAmplitude * (-t) ** ISING_3D.beta;

// ── A slice through the fluctuating density ─────────────────────────────────

/** Points along one side of the slice; a power of two. */
export const SLICE_POINTS = 128;

/** In-place radix-2 Fourier transform of one line of length n (no normalisation). */
function fft(re: Float64Array, im: Float64Array, sign: 1 | -1): void {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let size = 2; size <= n; size *= 2) {
    const angle = (sign * 2 * Math.PI) / size;
    for (let k = 0; k < size / 2; k++) {
      const c = Math.cos(angle * k);
      const s = Math.sin(angle * k);
      for (let a = k; a < n; a += size) {
        const b = a + size / 2;
        const x = re[b] * c - im[b] * s;
        const y = re[b] * s + im[b] * c;
        re[b] = re[a] - x;
        im[b] = im[a] - y;
        re[a] += x;
        im[a] += y;
      }
    }
  }
}

function fft2(re: Float64Array, im: Float64Array, n: number, sign: 1 | -1): void {
  const lineRe = new Float64Array(n);
  const lineIm = new Float64Array(n);
  for (const [step, stride] of [[1, n], [n, 1]] as const) {
    for (let line = 0; line < n; line++) {
      for (let i = 0; i < n; i++) {
        lineRe[i] = re[line * stride + i * step];
        lineIm[i] = im[line * stride + i * step];
      }
      fft(lineRe, lineIm, sign);
      for (let i = 0; i < n; i++) {
        re[line * stride + i * step] = lineRe[i];
        im[line * stride + i * step] = lineIm[i];
      }
    }
  }
}

let noise: { re: Float64Array; im: Float64Array } | null = null;

/** The transform of one fixed sheet of white noise, so patches change smoothly with ξ. */
function noiseSpectrum() {
  if (noise) return noise;
  const rng = createRng(1869);
  const size = SLICE_POINTS ** 2;
  const re = Float64Array.from({ length: size }, () => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng()));
  const im = new Float64Array(size);
  fft2(re, im, SLICE_POINTS, 1);
  noise = { re, im };
  return noise;
}

/**
 * Density departures on a flat slice through a fluid whose correlations are
 * Ornstein–Zernike, S(k) ∝ 1/(k² + ξ⁻²). Cutting a slice adds up the waves
 * across it, which leaves a spectrum ∝ (k² + ξ⁻²)^−½. Scaled to mean 0, rms 1.
 *
 * @param xi correlation length in units of the slice's side
 */
export function densitySlice(xi: number): Float64Array {
  const n = SLICE_POINTS;
  const source = noiseSpectrum();
  const re = source.re.slice();
  const im = source.im.slice();
  for (let row = 0; row < n; row++) {
    const ky = 2 * Math.PI * (row < n / 2 ? row : row - n);
    for (let col = 0; col < n; col++) {
      const kx = 2 * Math.PI * (col < n / 2 ? col : col - n);
      const i = row * n + col;
      const amplitude = i === 0 ? 0 : (kx * kx + ky * ky + 1 / (xi * xi)) ** -0.25;
      re[i] *= amplitude;
      im[i] *= amplitude;
    }
  }
  fft2(re, im, n, -1);
  let sum = 0;
  for (const v of re) sum += v * v;
  const rms = Math.sqrt(sum / re.length);
  return re.map((v) => v / rms);
}

// ── Saturation densities ────────────────────────────────────────────────────

export interface SaturatedFluid {
  id: string;
  formula: string;
  tcK: number;
  /** Critical density, kg/m³. */
  rhoC: number;
  /** [T in K, liquid density, vapour density in kg/m³]. */
  saturation: readonly (readonly [number, number, number])[];
}

/**
 * NIST Chemistry WebBook, "Thermophysical Properties of Fluid Systems",
 * webbook.nist.gov/chemistry/fluid, fetched 2026-12-30. The tables are computed
 * from reference equations of state that were fitted to measurements. The first
 * eight are the fluids Guggenheim compared in 1945.
 */
export const SATURATED_FLUIDS: readonly SaturatedFluid[] = [
  {
    id: "neon", formula: "Ne", tcK: 44.4, rhoC: 486,
    saturation: [
      [44.1804, 608.25, 367.33], [44.0469, 634.57, 342.79], [43.602, 692.05, 291.27], [42.7122, 764, 231.25], [41.3774, 837.93, 175.19], [40.0427, 894.52, 136.56], [37.8181, 969.41, 91.931], [35.5935, 1030.4, 61.731], [31.1443, 1129.9, 25.675],
    ],
  },
  {
    id: "argon", formula: "Ar", tcK: 150.687, rhoC: 535.6,
    saturation: [
      [149.934, 685.37, 389.91], [149.18, 728.65, 350.39], [147.673, 785.6, 300.55], [144.66, 861.55, 238.79], [140.139, 941.59, 180.3], [135.618, 1003.8, 140.02], [128.084, 1087.9, 93.485], [120.55, 1158.1, 62.023], [105.481, 1275.7, 24.812],
    ],
  },
  {
    id: "krypton", formula: "Kr", tcK: 209.48, rhoC: 909.21,
    saturation: [
      [208.433, 1164.1, 682.47], [207.385, 1245.5, 610.94], [205.29, 1348.1, 521.87], [201.101, 1480.3, 412.93], [194.816, 1618, 310.82], [188.532, 1725.1, 240.92], [178.058, 1870.3, 160.54], [167.584, 1992, 106.39], [146.636, 2196.2, 42.517],
    ],
  },
  {
    id: "xenon", formula: "Xe", tcK: 289.733, rhoC: 1102.9,
    saturation: [
      [288.284, 1427.2, 814.41], [286.836, 1523.9, 728.37], [283.938, 1646.2, 621.9], [278.144, 1805, 492.03], [269.452, 1971.4, 370.36], [260.76, 2101.1, 287.03], [246.273, 2277.3, 191.15], [231.786, 2424.7, 126.52], [202.813, 2671.9, 50.326],
    ],
  },
  {
    id: "nitrogen", formula: "N₂", tcK: 126.192, rhoC: 313.3,
    saturation: [
      [125.561, 402.81, 226.33], [124.93, 428.47, 203.05], [123.668, 462.32, 173.59], [121.144, 507.35, 137.16], [117.359, 554.82, 102.83], [113.573, 591.82, 79.283], [107.263, 641.83, 52.253], [100.954, 683.54, 34.154], [88.3344, 753.55, 13.136],
    ],
  },
  {
    id: "oxygen", formula: "O₂", tcK: 154.581, rhoC: 436.14,
    saturation: [
      [153.808, 559.5, 315.63], [153.035, 595.46, 283.3], [151.489, 642.31, 242.42], [148.398, 704.82, 191.82], [143.76, 770.89, 144.08], [139.123, 822.2, 111.32], [131.394, 891.4, 73.661], [123.665, 949.1, 48.389], [108.207, 1045.8, 18.887],
    ],
  },
  {
    id: "carbonMonoxide", formula: "CO", tcK: 132.86, rhoC: 303.91,
    saturation: [
      [132.196, 394.23, 220.13], [131.531, 419.58, 196.94], [130.203, 452.22, 168.21], [127.546, 495.52, 132.9], [123.56, 541.69, 99.562], [119.574, 578.18, 76.649], [112.931, 628.13, 50.334], [106.288, 670.19, 32.745], [93.002, 740.98, 12.422],
    ],
  },
  {
    id: "methane", formula: "CH₄", tcK: 190.564, rhoC: 162.66,
    saturation: [
      [189.611, 208.73, 117.67], [188.658, 222.03, 105.5], [186.753, 239.52, 90.241], [182.941, 262.73, 71.45], [177.225, 287.11, 53.753], [171.508, 306.05, 41.609], [161.979, 331.62, 27.635], [152.451, 352.89, 18.236], [133.395, 388.37, 7.2102],
    ],
  },
  {
    id: "carbonDioxide", formula: "CO₂", tcK: 304.1282, rhoC: 467.6,
    saturation: [
      [302.608, 614.75, 325.27], [301.087, 656.73, 287.85], [298.707, 701.79, 249.83], [292.624, 778.94, 190.16], [283.5, 858.51, 136.76], [274.376, 920, 101.53], [259.17, 1003, 62.737], [243.964, 1072.3, 38.137], [216.592, 1178.5, 13.761],
    ],
  },
  {
    id: "water", formula: "H₂O", tcK: 647.096, rhoC: 322,
    saturation: [
      [643.861, 442.62, 209.37], [640.625, 476.29, 181.27], [634.154, 521.8, 147.84], [621.212, 582.3, 109.02], [601.799, 644.52, 75.209], [582.386, 692.38, 53.847], [550.032, 755.75, 31.491], [517.677, 806.91, 18.145], [452.967, 887.19, 5.1382],
    ],
  },
];

/** The range of −t over which the slope in FIG.26b is fitted. */
export const FIT_RANGE = { from: 0.0095, to: 0.301 } as const;

/** One point of a coexistence curve: distance below T_c and density gap, raw and reduced. */
export interface GapPoint {
  kelvinBelow: number;
  gap: number;
  /** −t = (T_c − T)/T_c. */
  distance: number;
  /** (ρ_liq − ρ_gas)/ρ_c. */
  reducedGap: number;
}

export const gapPoints = (fluid: SaturatedFluid): GapPoint[] =>
  fluid.saturation.map(([T, liquid, vapour]) => ({
    kelvinBelow: fluid.tcK - T,
    gap: liquid - vapour,
    distance: (fluid.tcK - T) / fluid.tcK,
    reducedGap: (liquid - vapour) / fluid.rhoC,
  }));

/** Least-squares power law y = B·x^β through points on logarithmic axes. */
export function fitPowerLaw(points: readonly (readonly [number, number])[]): { exponent: number; amplitude: number } {
  if (points.length < 2) throw new RangeError("a fit needs at least two points");
  const logs = points.map(([x, y]) => [Math.log(x), Math.log(y)] as const);
  const mx = logs.reduce((s, [x]) => s + x, 0) / logs.length;
  const my = logs.reduce((s, [, y]) => s + y, 0) / logs.length;
  const sxy = logs.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0);
  const sxx = logs.reduce((s, [x]) => s + (x - mx) ** 2, 0);
  const exponent = sxy / sxx;
  return { exponent, amplitude: Math.exp(my - exponent * mx) };
}

/** Slope and constant of one fluid's reduced coexistence curve over FIT_RANGE. */
export const fitFluid = (fluid: SaturatedFluid) =>
  fitPowerLaw(
    gapPoints(fluid)
      .filter((p) => p.distance >= FIT_RANGE.from && p.distance <= FIT_RANGE.to)
      .map((p) => [p.distance, p.reducedGap] as const),
  );

// ── Landau's free energy ────────────────────────────────────────────────────

/** F − F₀ = a·t·m² + b·m⁴. */
export const landauFreeEnergy = (m: number, t: number, a = 1, b = 1) => a * t * m * m + b * m ** 4;

/** The equilibrium order parameter: 0 above T_c, √(−at/2b) below it (the other well has the opposite sign). */
export const landauMinimum = (t: number, a = 1, b = 1) => (t >= 0 ? 0 : Math.sqrt((-a * t) / (2 * b)));

/** Height of the hump at m = 0 above the wells, a²t²/4b; 0 above T_c. */
export const landauBarrier = (t: number, a = 1, b = 1) => (t >= 0 ? 0 : (a * a * t * t) / (4 * b));
