/**
 * A puck that slides past a mark on the ice, and its angular momentum about
 * that mark. It passes straight by, or a slack cord tied to the mark goes
 * taut at the closest point and swings it round. The angular momentum is the
 * same all the way in both cases.
 *
 * The mark is the origin, x points along the motion and y up the page. The
 * path is the line y = −d, so a positive d gives a positive (anticlockwise)
 * angular momentum. SI units.
 */

/** Speed of the puck, m/s. */
export const PUCK_SPEED = 1;
/** Time at which it is closest to the mark, s. */
export const PUCK_CLOSEST = 3;
/** Length of the run, s. */
export const PUCK_DURATION = 6;

export interface PuckState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Distance from the mark, m. */
  r: number;
  /** How fast the line from the mark to the puck turns, rad/s. */
  omega: number;
}

/** `cord`: whether the cord catches the puck. With d = 0 it never does. */
export function puckState(t: number, d: number, cord: boolean): PuckState {
  const since = t - PUCK_CLOSEST;
  if (cord && d !== 0 && since > 0) {
    const r = Math.abs(d);
    const omega = PUCK_SPEED / d;
    const angle = (-Math.PI / 2) * Math.sign(d) + omega * since;
    const x = r * Math.cos(angle);
    const y = r * Math.sin(angle);
    return { x, y, vx: -omega * y, vy: omega * x, r, omega };
  }
  const x = PUCK_SPEED * since;
  const r = Math.hypot(x, d);
  return { x, y: -d, vx: PUCK_SPEED, vy: 0, r, omega: r === 0 ? 0 : (PUCK_SPEED * d) / (r * r) };
}

/** Angular momentum about the mark, kg·m²/s: L = m·v·d, with the sign of d. */
export function puckAngularMomentum(mass: number, d: number): number {
  return mass * PUCK_SPEED * d;
}

/** Area that the line from the mark to the puck sweeps each second, m²/s. */
export function puckArealRate(d: number): number {
  return (PUCK_SPEED * Math.abs(d)) / 2;
}
