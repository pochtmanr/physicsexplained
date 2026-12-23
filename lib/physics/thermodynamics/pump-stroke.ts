/**
 * One stroke of a pump whose outlet is shut: air squeezed at a steady piston
 * speed while its heat leaks away. Between the two limits (no heat escapes,
 * all of it escapes) the temperature T follows, with s = t / D from 0 to 1,
 *
 *   dT/ds = (γ − 1) T · (dr/ds)/r − (D/τ)(T − T_room)
 *
 * r = V₁/V is the compression, D the time of the stroke and τ the time in
 * which an unmoving gas would lose all but 1/e of its extra warmth.
 */

export const PUMP = {
  /** Room temperature and starting temperature of the air, K. */
  room: 295,
  /** Compression V₁/V₂ of a full stroke. */
  ratio: 3.2,
  /** γ of air. */
  gamma: 1.4,
  /** Pressure at the start, Pa. */
  p0: 101_325,
  /** Time constant of the heat leak, s. */
  tau: 1,
} as const;

export interface PumpState {
  /** Compression V₁/V so far. */
  ratio: number;
  /** Temperature of the air, K. */
  temperature: number;
  /** Pressure of the air, Pa. */
  pressure: number;
  /** Share of the work done on the air that has left as heat, 0–1. */
  escaped: number;
}

/** Compression V₁/V after the fraction s (0–1) of the stroke. */
export function pumpCompression(s: number): number {
  return 1 / (1 - (1 - 1 / PUMP.ratio) * s);
}

/** Temperature with no heat escaping: T_room · r^(γ−1), K. */
export function sealedTemperature(ratio: number): number {
  return PUMP.room * Math.pow(ratio, PUMP.gamma - 1);
}

/** The whole stroke of `duration` seconds as `steps + 1` states evenly spaced in time. */
export function pumpStroke(duration: number, steps = 200): PumpState[] {
  if (!(duration > 0)) throw new RangeError("duration must be positive");
  const { room, gamma, p0, tau, ratio: full } = PUMP;
  const a = 1 - 1 / full;
  const leak = duration / tau;
  const slope = (s: number, T: number) => ((gamma - 1) * T * a) / (1 - a * s) - leak * (T - room);
  // Substeps keep the slowest stroke accurate: leak · h stays below 0.05.
  const sub = Math.max(1, Math.ceil((leak * 20) / steps));
  const h = 1 / (steps * sub);
  const cv = 1 / (gamma - 1); // in units of nR
  let T: number = room;
  let heat = 0; // in units of nR · K
  const out: PumpState[] = [];
  for (let i = 0; i <= steps; i++) {
    const r = pumpCompression(i / steps);
    const work = heat + cv * (T - room);
    out.push({ ratio: r, temperature: T, pressure: (p0 * r * T) / room, escaped: work > 0 ? heat / work : 0 });
    if (i === steps) break;
    for (let j = 0; j < sub; j++) {
      const s = (i * sub + j) * h;
      const k1 = slope(s, T);
      const k2 = slope(s + h / 2, T + (h / 2) * k1);
      const k3 = slope(s + h / 2, T + (h / 2) * k2);
      const k4 = slope(s + h, T + h * k3);
      const next = T + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      heat += cv * leak * h * ((T + next) / 2 - room);
      T = next;
    }
  }
  return out;
}

/** The state after the fraction s (0–1) of a stroke from `pumpStroke`. */
export function pumpStateAt(path: readonly PumpState[], s: number): PumpState {
  const x = Math.min(1, Math.max(0, s)) * (path.length - 1);
  const i = Math.min(path.length - 2, Math.floor(x));
  const f = x - i;
  const mix = (p: number, q: number) => p + (q - p) * f;
  const [p, q] = [path[i], path[i + 1]];
  return {
    ratio: pumpCompression(Math.min(1, Math.max(0, s))),
    temperature: mix(p.temperature, q.temperature),
    pressure: mix(p.pressure, q.pressure),
    escaped: mix(p.escaped, q.escaped),
  };
}
