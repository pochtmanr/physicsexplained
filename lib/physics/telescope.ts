/** Paraxial optics of a two-element telescope, and the diffraction limit. */

export const ARCSEC_PER_RAD = (180 / Math.PI) * 3600;
/** Pupil of a young eye fully adapted to the dark, in mm. */
export const EYE_PUPIL_MM = 7;

// ── Light paths ────────────────────────────────────────────────────────

export interface RayPoint {
  /** Distance along the light path from the objective or main mirror. */
  z: number;
  /** Height above the axis. */
  y: number;
}

export interface TelescopeRayInput {
  /** Height at which the ray meets the objective or main mirror. */
  y: number;
  /** Slope of the incoming ray (the star's angle from the axis). */
  slope: number;
  /** Focal lengths of the objective (or mirror) and of the eyepiece. */
  fo: number;
  fe: number;
  /** Where to start drawing, before the objective (negative). */
  zStart: number;
  /** Where to stop, after the eyepiece. */
  zEnd: number;
}

/**
 * Corners of one ray's path: start, objective, focal plane, eyepiece, end.
 * Every ray of one star crosses the focal plane at the same height, slope × fo,
 * so after the eyepiece they are parallel again, with slope −slope × fo / fe.
 */
export function traceTelescopeRay({ y, slope, fo, fe, zStart, zEnd }: TelescopeRayInput): RayPoint[] {
  const image = slope * fo;
  const inside = (image - y) / fo;
  const atEyepiece = image + inside * fe;
  const out = inside - atEyepiece / fe;
  return [
    { z: zStart, y: y + slope * zStart },
    { z: 0, y },
    { z: fo, y: image },
    { z: fo + fe, y: atEyepiece },
    { z: zEnd, y: atEyepiece + out * (zEnd - fo - fe) },
  ];
}

/**
 * Fold a path at a flat mirror standing at 45° across the axis at z = `zFlat`.
 * The result is in the plane of the drawing: `z` along the first axis, `y`
 * across it. Light beyond the flat travels towards +y.
 */
export function foldAtFlat(path: readonly RayPoint[], zFlat: number): RayPoint[] {
  const beyond = (p: RayPoint) => p.z - p.y - zFlat;
  const reflect = (p: RayPoint): RayPoint => ({ z: zFlat + p.y, y: p.z - zFlat });
  const out: RayPoint[] = [];
  path.forEach((p, i) => {
    const d = beyond(p);
    const prev = path[i - 1];
    if (prev) {
      const dPrev = beyond(prev);
      if (dPrev < 0 && d >= 0) {
        const s = dPrev / (dPrev - d);
        out.push({ z: prev.z + s * (p.z - prev.z), y: prev.y + s * (p.y - prev.y) });
      }
    }
    out.push(d > 0 ? reflect(p) : p);
  });
  return out;
}

export const magnification = (fo: number, fe: number): number => fo / fe;
/** Diameter of the beam that leaves the eyepiece. */
export const exitPupil = (aperture: number, fo: number, fe: number): number => (aperture * fe) / fo;
/** Distance behind the eyepiece at which the beams of all stars cross. */
export const exitPupilDistance = (fo: number, fe: number): number => fe * (1 + fe / fo);
/** How many times more light the aperture (mm) collects than the dark-adapted eye. */
export const lightGain = (apertureMm: number): number => (apertureMm / EYE_PUPIL_MM) ** 2;

// ── Diffraction ────────────────────────────────────────────────────────

/** Bessel function J₁, from its integral; the trapezium rule converges very fast here. */
export function besselJ1(x: number): number {
  const n = 24 + 2 * Math.ceil(Math.abs(x));
  // The integrand is even and periodic, so end points count half.
  let sum = 0.5 * (Math.cos(0) + Math.cos(Math.PI));
  for (let k = 1; k < n; k++) {
    const t = (Math.PI * k) / n;
    sum += Math.cos(t - x * Math.sin(t));
  }
  return sum / n;
}

/** Brightness of the Airy pattern, 1 at the centre, at v = πDθ/λ. */
export function airy(v: number): number {
  if (Math.abs(v) < 1e-6) return 1;
  return ((2 * besselJ1(v)) / v) ** 2;
}

/** First zero of J₁: the first dark ring. */
export const AIRY_FIRST_ZERO = 3.8317059702;

/** v for an angle in arcseconds, a wavelength in µm and an aperture in m. */
export function airyArgument(arcsec: number, wavelengthUm: number, apertureM: number): number {
  return (Math.PI * apertureM * (arcsec / ARCSEC_PER_RAD)) / (wavelengthUm * 1e-6);
}

/** Rayleigh's limit, the angle of the first dark ring (1.22 λ/D), in arcseconds. */
export function rayleighLimit(wavelengthUm: number, apertureM: number): number {
  return (AIRY_FIRST_ZERO / Math.PI) * ((wavelengthUm * 1e-6) / apertureM) * ARCSEC_PER_RAD;
}

/** Light of two equal stars `separation` apart, along the line through them, from its middle. */
export function pairProfile(x: number, separation: number, toV: (angle: number) => number): number {
  return airy(toV(x - separation / 2)) + airy(toV(x + separation / 2));
}

/**
 * Depth of the dip between two equal stars, as a fraction of the brightest
 * point: 0 when they form one blob, about 0.26 at Rayleigh's limit.
 * `ratio` is the separation divided by that limit.
 */
export function dipBetween(ratio: number): number {
  // Past eight limits the dip is complete to a part in ten thousand.
  const sep = Math.min(ratio, 8) * AIRY_FIRST_ZERO;
  const same = (v: number) => v;
  const middle = pairProfile(0, sep, same);
  let peak = middle;
  const reach = sep / 2 + 1;
  for (let k = 1; k <= 400; k++) peak = Math.max(peak, pairProfile((reach * k) / 400, sep, same));
  return 1 - middle / peak;
}

/** Median sharpness the air allows at one of the best sites (Paranal), in arcseconds. */
export const GOOD_SEEING = 0.8;

export interface Instrument {
  id: string;
  /** Aperture in metres. */
  aperture: number;
  /** Wavelength its limit is quoted at, in µm. */
  wavelength: number;
}

/** Instruments marked on the graph and listed in the article's table. */
export const INSTRUMENTS = [
  { id: "eye", aperture: 0.007, wavelength: 0.55 },
  { id: "galileo", aperture: 0.015, wavelength: 0.55 },
  { id: "newton", aperture: 0.033, wavelength: 0.55 },
  { id: "herschel", aperture: 1.22, wavelength: 0.55 },
  { id: "yerkes", aperture: 1.02, wavelength: 0.55 },
  { id: "hooker", aperture: 2.54, wavelength: 0.55 },
  { id: "hale", aperture: 5.08, wavelength: 0.55 },
  { id: "hubble", aperture: 2.4, wavelength: 0.55 },
  { id: "keck", aperture: 10, wavelength: 0.55 },
  { id: "jwst", aperture: 6.5, wavelength: 2 },
] as const satisfies readonly Instrument[];
export type InstrumentId = (typeof INSTRUMENTS)[number]["id"];

export function instrument(id: InstrumentId): Instrument {
  return INSTRUMENTS.find((i) => i.id === id)!;
}
