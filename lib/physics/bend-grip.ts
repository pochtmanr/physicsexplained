/**
 * A car on a level bend: the inward force it needs and the most its tyres can
 * give. SI units; speeds in m/s.
 */

/** Gravity at the Earth's surface, m/s². */
const G = 9.81;

export type RoadSurface = "dry" | "wet";

/**
 * Coefficients of friction between tyres and road quoted by HyperPhysics from
 * Jones and Childers: about 0.7 on a dry road and 0.4 on a wet one.
 */
export const ROAD_GRIP: Readonly<Record<RoadSurface, number>> = { dry: 0.7, wet: 0.4 };

/** Inward force in N that keeps a mass m on a circle of radius r at speed v. */
export function centripetalForce(mass: number, v: number, r: number): number {
  return (mass * v * v) / r;
}

/** Largest friction force in N on a level road, grip coefficient times weight. */
export function gripLimit(mass: number, mu: number): number {
  return mu * mass * G;
}

/** Highest speed in m/s at which the grip still holds the car on the bend. */
export function maxBendSpeed(r: number, mu: number): number {
  return Math.sqrt(mu * G * r);
}

/** Radius in m of the tightest circle the tyres allow at speed v. */
export function tightestRadius(v: number, mu: number): number {
  return (v * v) / (mu * G);
}

/**
 * Point reached after a distance s on a left-hand circle of radius r that
 * starts at the origin heading along +y, with the inward unit vector there.
 */
export function bendPoint(r: number, s: number) {
  const a = s / r;
  return {
    x: -r * (1 - Math.cos(a)),
    y: r * Math.sin(a),
    angle: a,
    inward: { x: -Math.cos(a), y: -Math.sin(a) },
  };
}

/**
 * A body going round a circle counter-clockwise at constant speed, whose
 * inward force is switched off at `releaseAt` (null: never). From then on it
 * keeps its velocity. Positions are in radii; `t` and `period` in seconds.
 */
export function releasedOrbit(t: number, period: number, start: number, releaseAt: number | null) {
  const omega = (2 * Math.PI) / period;
  const free = releaseAt !== null && t > releaseAt;
  const angle = start + omega * (free ? releaseAt : t);
  const way = { x: -Math.sin(angle), y: Math.cos(angle) };
  const s = free ? omega * (t - releaseAt) : 0;
  return {
    x: Math.cos(angle) + way.x * s,
    y: Math.sin(angle) + way.y * s,
    /** Unit vector of the velocity. */
    way,
    /** Angle on the circle, or the one at which the body left it. */
    angle,
    free,
  };
}
