/**
 * A linear oscillator with friction, pushed by a force that varies as a sine
 * wave: x'' + (ω₀/Q) x' + ω₀² x = ω₀² s sin(ωt), where s is the displacement
 * the peak force would hold if it were steady.
 */

/**
 * The settled motion, for a push at `ratio` times the natural frequency.
 * `gain` is the amplitude divided by s; `lag` is how far the displacement
 * runs behind the push, in radians from 0 to π.
 */
export function steadyResponse(ratio: number, q: number) {
  const stiff = 1 - ratio * ratio;
  const friction = ratio / q;
  return { gain: 1 / Math.hypot(stiff, friction), lag: Math.atan2(friction, stiff) };
}

/**
 * Where the amplitude curve is highest, and how high. With Q of 1/√2 or less
 * it has no peak: it only falls from its value for a steady push.
 */
export function resonancePeak(q: number): { ratio: number; gain: number } | null {
  if (q <= Math.SQRT1_2) return null;
  const ratio = Math.sqrt(1 - 1 / (2 * q * q));
  return { ratio, gain: steadyResponse(ratio, q).gain };
}

/**
 * The two frequency ratios at which the amplitude is 1/√2 of its peak, that
 * is, half the peak energy. Null when the curve does not fall that far on the
 * low side.
 */
export function halfPowerBand(q: number): { from: number; to: number } | null {
  const peak = resonancePeak(q);
  if (!peak) return null;
  // (1 − u)² + u/Q² = 2/peak², with u the ratio squared
  const b = 1 / (q * q) - 2;
  const c = 1 - 2 / (peak.gain * peak.gain);
  if (c < 0) return null;
  const root = Math.sqrt(b * b - 4 * c);
  return { from: Math.sqrt((-b - root) / 2), to: Math.sqrt((-b + root) / 2) };
}

export interface DrivenOscillator {
  /** Natural angular frequency without friction, rad/s. */
  omega0: number;
  /** Angular frequency of the push, rad/s. */
  omega: number;
  /** Q factor, above ½ so that the free motion oscillates. */
  q: number;
  /** Displacement the peak push would hold if it were steady. */
  hold: number;
}

/**
 * Displacement and velocity at time t of an oscillator that hangs at rest
 * until the push starts at t = 0: the settled motion plus a dying free one.
 */
export function drivenFromRest(t: number, o: DrivenOscillator): { x: number; v: number } {
  const { gain, lag } = steadyResponse(o.omega / o.omega0, o.q);
  const a = o.hold * gain;
  const decay = o.omega0 / (2 * o.q);
  const free = Math.sqrt(o.omega0 * o.omega0 - decay * decay);
  // x(0) = 0 and x'(0) = 0 fix the free part.
  const b = a * Math.sin(lag);
  const c = (decay * b - a * o.omega * Math.cos(lag)) / free;
  const fade = Math.exp(-decay * t);
  const cos = Math.cos(free * t);
  const sin = Math.sin(free * t);
  return {
    x: a * Math.sin(o.omega * t - lag) + fade * (b * cos + c * sin),
    v:
      a * o.omega * Math.cos(o.omega * t - lag) +
      fade * ((c * free - decay * b) * cos - (b * free + decay * c) * sin),
  };
}

/** The swing of the figure: a child pushed gently by a smooth, regular force. */
export const PUSHED_SWING = {
  /** Time of one free swing, s. */
  period: 3,
  /** Child and seat, kg. */
  mass: 30,
  /** Largest push, N. */
  push: 9,
} as const;

const G = 9.81; // m/s²

/** Length in m of a simple pendulum with this period. */
export function pendulumLength(period: number): number {
  return G * (period / (2 * Math.PI)) ** 2;
}

export interface SwingSample {
  t: number;
  /** Angle from the vertical, rad. */
  angle: number;
  /** Energy the push gave over the last push cycle, J. Negative: it took some. */
  given: number;
  /** Energy lost to friction over the last push cycle, J. */
  lost: number;
}

/**
 * The swing started from rest by `perMinute` pushes a minute, sampled evenly.
 * The angle is treated as small, so that the period does not depend on it.
 */
export function pushedSwing(perMinute: number, q: number, duration: number, steps: number) {
  const { period, mass, push } = PUSHED_SWING;
  const length = pendulumLength(period);
  const omega = (2 * Math.PI * perMinute) / 60;
  const oscillator: DrivenOscillator = {
    omega0: (2 * Math.PI) / period,
    omega,
    q,
    hold: push / (mass * G),
  };
  const friction = (mass * oscillator.omega0) / q; // N per m/s
  const h = duration / steps;
  const angle: number[] = [];
  const given = [0];
  const lost = [0];
  let before = { given: 0, lost: 0 };
  for (let i = 0; i <= steps; i++) {
    const { x, v } = drivenFromRest(i * h, oscillator);
    const speed = length * v;
    const power = {
      given: push * Math.sin(omega * i * h) * speed,
      lost: friction * speed * speed,
    };
    angle.push(x);
    if (i > 0) {
      given.push(given[i - 1]! + (h * (power.given + before.given)) / 2);
      lost.push(lost[i - 1]! + (h * (power.lost + before.lost)) / 2);
    }
    before = power;
  }
  // Total up to a time between two samples
  const upTo = (sum: number[], t: number) => {
    if (t <= 0) return 0;
    const at = Math.min(t / h, steps);
    const i = Math.min(Math.floor(at), steps - 1);
    return sum[i]! + (at - i) * (sum[i + 1]! - sum[i]!);
  };
  const cycle = 60 / perMinute;
  const samples: SwingSample[] = angle.map((a, i) => ({
    t: i * h,
    angle: a,
    given: given[i]! - upTo(given, i * h - cycle),
    lost: lost[i]! - upTo(lost, i * h - cycle),
  }));
  return {
    samples,
    /** Amplitude it settles at, rad. */
    settled: oscillator.hold * steadyResponse(omega / oscillator.omega0, q).gain,
    /** The push as a fraction of its peak, from −1 (left) to 1 (right). */
    pushAt: (t: number) => Math.sin(omega * t),
  };
}
