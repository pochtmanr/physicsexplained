/**
 * Geometry of the ellipse: the string construction, area, perimeter and the
 * oblique cut through a cone. `a` is half the long axis, `b` half the short
 * one; lengths share any one unit.
 */

/** Half the short axis when the string is 2a long and the pins are 2c apart. */
export function stringSemiMinor(a: number, c: number): number {
  return Math.sqrt(Math.max(0, a * a - c * c));
}

export interface PencilPoint {
  /** Position from the centre, pins on the x axis at −c and +c, y up. */
  x: number;
  y: number;
  /** Lengths of the string from the left and the right pin to the pencil. */
  left: number;
  right: number;
}

/** The pencil at parameter `t` (0 at the right end, anticlockwise, radians). */
export function pencilPoint(t: number, a: number, c: number): PencilPoint {
  const x = a * Math.cos(t);
  const y = stringSemiMinor(a, c) * Math.sin(t);
  return { x, y, left: Math.hypot(x + c, y), right: Math.hypot(x - c, y) };
}

export function ellipseArea(a: number, b: number): number {
  return Math.PI * a * b;
}

/**
 * Exact perimeter, 4a E(e), by the arithmetic-geometric mean:
 * E = K (1 − Σ 2ⁿ⁻¹ cₙ²), with c₀ = e and K = π / (2 AGM(1, b/a)).
 */
export function ellipsePerimeter(a: number, b: number): number {
  const long = Math.max(a, b);
  const short = Math.min(a, b);
  if (long === 0) return 0;
  // Flat: the outline runs out along the long axis and back.
  if (short === 0) return 4 * long;
  let x = 1;
  let y = short / long;
  let power = 0.5;
  let sum = power * (1 - y * y);
  for (let i = 0; i < 40 && Math.abs(x - y) > 1e-15; i++) {
    const half = (x - y) / 2;
    const mean = (x + y) / 2;
    y = Math.sqrt(x * y);
    x = mean;
    power *= 2;
    sum += power * half * half;
  }
  return 4 * long * (Math.PI / (2 * x)) * (1 - sum);
}

/** The circle with the average radius, π(a + b). Never too large. */
export function perimeterFromMeanRadius(a: number, b: number): number {
  return Math.PI * (a + b);
}

/** Ramanujan's short formula of 1914. */
export function perimeterRamanujan(a: number, b: number): number {
  return Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
}

/**
 * How far a round plate is turned from face on, seen from far away, when it
 * looks like an ellipse with this short-to-long ratio. Degrees.
 */
export function plateTilt(ratio: number): number {
  return (Math.acos(Math.min(1, Math.max(0, ratio))) * 180) / Math.PI;
}

export interface ConeCut {
  /** Ends of the long axis along the cut, from where it crosses the cone's axis. */
  near: number;
  far: number;
  a: number;
  b: number;
  e: number;
}

/**
 * A plane crosses the axis of a cone at distance `h` from the tip, tilted by
 * `tilt` from the plane at right angles to the axis. `halfAngle` is between
 * the axis and the side. Angles in radians. The cut is closed only while the
 * plane is less steep than the side: tilt < π/2 − halfAngle.
 */
export function coneCut(h: number, halfAngle: number, tilt: number): ConeCut {
  const slope = Math.tan(halfAngle);
  const far = (h * slope) / (Math.cos(tilt) - Math.sin(tilt) * slope);
  const near = (-h * slope) / (Math.cos(tilt) + Math.sin(tilt) * slope);
  const a = (far - near) / 2;
  // Halfway along, the cone has radius z tan(halfAngle) at distance x off axis.
  const mid = (far + near) / 2;
  const radius = (h + mid * Math.sin(tilt)) * slope;
  const b = Math.sqrt(Math.max(0, radius * radius - (mid * Math.cos(tilt)) ** 2));
  return { near, far, a, b, e: Math.sin(tilt) / Math.cos(halfAngle) };
}
