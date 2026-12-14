/**
 * The quadrant: a quarter circle with sights along one straight edge, a scale
 * of degrees on the arc and a plumb line from the corner.
 *
 * Angles are in degrees and lengths in metres unless a name says otherwise.
 * In the plane of the instrument x points towards the star's horizon and y up.
 */

const RAD = Math.PI / 180;

/** One arcminute, in radians. */
export const ARCMIN = RAD / 60;
/** Distance at which a scale is comfortably read, mm. */
export const READING_DISTANCE_MM = 250;
/** Width of one arcminute at that distance: the finest gap a normal eye separates, mm. */
export const EYE_LIMIT_MM = READING_DISTANCE_MM * ARCMIN;

/** J2000 declination of Vega, degrees. */
export const VEGA_DECLINATION = 38.7837;

export interface Point {
  x: number;
  y: number;
}

export interface HeldQuadrant {
  /** The end of the sighting edge at the observer's eye; the scale's 90 is here. */
  eye: Point;
  /** The corner, where the plumb line hangs. */
  corner: Point;
  /** The far end of the arc; the scale's 0 is here. */
  zeroEnd: Point;
}

/** A quadrant of unit radius whose sights point `tilt` degrees above the horizon. */
export function heldQuadrant(tilt: number): HeldQuadrant {
  const a = tilt * RAD;
  const corner = { x: Math.cos(a), y: Math.sin(a) };
  return {
    eye: { x: 0, y: 0 },
    corner,
    zeroEnd: { x: corner.x + Math.sin(a), y: corner.y - Math.cos(a) },
  };
}

/** Where the scale mark for `degrees` sits, for a quadrant held at `tilt`. */
export function scaleMark(tilt: number, degrees: number, radius = 1): Point {
  const { corner } = heldQuadrant(tilt);
  // The zero radius points `tilt` past straight down; the marks run back towards the eye.
  const a = (tilt - degrees) * RAD;
  return { x: corner.x + radius * Math.sin(a), y: corner.y - radius * Math.cos(a) };
}

/** The mark the plumb line crosses, worked out from the drawn points alone. */
export function plumbReading({ corner, zeroEnd }: HeldQuadrant): number {
  const toZero = { x: zeroEnd.x - corner.x, y: zeroEnd.y - corner.y };
  // The plumb line is (0, -1).
  return Math.atan2(toZero.x, -toZero.y) / RAD;
}

/** Height of a body as it crosses the meridian, degrees above the nearer horizon. */
export function meridianAltitude(latitude: number, declination: number): number {
  return 90 - Math.abs(latitude - declination);
}

/** Latitude from a meridian altitude. `south`: the body stood south of the zenith. */
export function latitudeFromMeridian(
  altitude: number,
  declination: number,
  south: boolean,
): number {
  const zenithDistance = 90 - altitude;
  return south ? declination + zenithDistance : declination - zenithDistance;
}

/** Length of an angle on a scale of this radius, mm. */
export function arcLengthMm(radiusM: number, arcminutes: number): number {
  return radiusM * 1000 * arcminutes * ARCMIN;
}

/** The smallest step on the scale the bare eye can separate, arcminutes. */
export function finestReadableArcmin(radiusM: number): number {
  return EYE_LIMIT_MM / (radiusM * 1000 * ARCMIN);
}

/** The smallest of `steps` (arcminutes) whose lines are at least `gapMm` apart, else the largest. */
export function finestStep(radiusM: number, steps: readonly number[], gapMm: number): number {
  const fits = steps.filter((s) => arcLengthMm(radiusM, s) >= gapMm);
  return fits.length > 0 ? Math.min(...fits) : Math.max(...steps);
}

/**
 * The dots of one transversal. Dot k sits k/parts of the way along the
 * division and k/parts of the way down the limb (0 outer edge, 1 inner edge).
 */
export function transversalDots(parts: number): { along: number; down: number }[] {
  return Array.from({ length: parts + 1 }, (_, k) => ({ along: k / parts, down: k / parts }));
}
