/**
 * Escape speed, and the straight-up flight of something launched from the
 * surface of a round body with no air and no other body near it.
 * Distances are in km, times in s and speeds in km/s.
 */

export interface GravityBody {
  /** G times the mass, km³/s². */
  gm: number;
  /** Mean radius, km. */
  radius: number;
}

/** GM and mean radius from the planetary data of the Jet Propulsion Laboratory. */
export const ESCAPE_BODIES = {
  ceres: { gm: 62.63, radius: 469.7 },
  moon: { gm: 4902.8, radius: 1737.4 },
  mars: { gm: 42828, radius: 3389.5 },
  earth: { gm: 398600.4, radius: 6371.0 },
  jupiter: { gm: 126687000, radius: 69911 },
} as const satisfies Record<string, GravityBody>;

export type EscapeBodyId = keyof typeof ESCAPE_BODIES;

/** Speed needed to leave for good from a distance `r` from the centre, km/s. */
export function escapeSpeed(gm: number, r: number): number {
  return Math.sqrt((2 * gm) / r);
}

/** Speed of a circular orbit at a distance `r` from the centre, km/s. */
export function circularSpeed(gm: number, r: number): number {
  return Math.sqrt(gm / r);
}

/**
 * Speed left infinitely far away after leaving `r` at speed `v`, km/s.
 * Undefined if the object never gets there.
 */
export function leftoverSpeed(gm: number, r: number, v: number): number | undefined {
  const square = v * v - (2 * gm) / r;
  if (square < -1e-9 * v * v) return undefined;
  return Math.sqrt(Math.max(0, square));
}

/**
 * Distance from the centre where an object sent straight up from `r` at
 * speed `v` stops and turns back, km. Infinity if it escapes.
 */
export function turningDistance(gm: number, r: number, v: number): number {
  if (leftoverSpeed(gm, r, v) !== undefined) return Infinity;
  return 1 / (1 / r - (v * v) / (2 * gm));
}

/** Speed on the way up at a distance `r`, after leaving `r0` at `v0`; 0 beyond the turning point. */
export function coastingSpeed(gm: number, r0: number, v0: number, r: number): number {
  return Math.sqrt(Math.max(0, v0 * v0 + 2 * gm * (1 / r - 1 / r0)));
}

export interface LaunchState {
  /** Above the surface, km. */
  height: number;
  /** Positive upwards, km/s. */
  speed: number;
  landed: boolean;
}

/**
 * Height and speed `time` seconds after a launch straight up from the surface
 * at `ratio` times the escape speed. Exact: the radial case of Kepler's
 * problem, with the anomaly found by bisection.
 */
export function verticalLaunch(body: GravityBody, ratio: number, time: number): LaunchState {
  const { gm, radius } = body;
  // In units of the radius and of the speed of an orbit at the surface.
  const tau = Math.max(0, time) * Math.sqrt(gm / radius ** 3);
  const energy = ratio * ratio - 1;
  let rho: number;
  let direction = 1;

  if (Math.abs(energy) < 1e-9) {
    rho = (1 + 1.5 * Math.SQRT2 * tau) ** (2 / 3);
  } else {
    const a = 1 / (2 * Math.abs(energy));
    const bound = energy < 0;
    const start = bound ? Math.acos(1 - 1 / a) : Math.acosh(1 + 1 / a);
    const clock = (eta: number) => a ** 1.5 * (bound ? eta - Math.sin(eta) : Math.sinh(eta) - eta);
    const target = clock(start) + tau;
    let lo = start;
    let hi = bound ? 2 * Math.PI - start : start + 1;
    if (bound && target >= clock(hi)) return { height: 0, speed: 0, landed: true };
    while (!bound && clock(hi) < target) hi *= 2;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (clock(mid) < target) lo = mid;
      else hi = mid;
    }
    const eta = (lo + hi) / 2;
    rho = bound ? a * (1 - Math.cos(eta)) : a * (Math.cosh(eta) - 1);
    if (bound && eta > Math.PI) direction = -1;
  }
  const speed = Math.sqrt(Math.max(0, 2 * (energy + 1 / rho)) * (gm / radius));
  return { height: (rho - 1) * radius, speed: direction * speed, landed: false };
}
