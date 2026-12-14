import { describe, expect, it } from "vitest";
import { drivenAmplitude } from "@/lib/physics/damped-oscillator";
import {
  PUSHED_SWING,
  drivenFromRest,
  halfPowerBand,
  pendulumLength,
  pushedSwing,
  resonancePeak,
  steadyResponse,
} from "@/lib/physics/driven-oscillator";

const deg = (r: number) => (r * 180) / Math.PI;
const G = 9.81;

describe("settled response", () => {
  it("agrees with the older amplitude formula", () => {
    for (const q of [0.5, 2, 10]) {
      for (const r of [0, 0.4, 1, 1.7]) {
        expect(steadyResponse(r, q).gain).toBeCloseTo(
          drivenAmplitude(r, 1, { omega0: 1, gamma: 1 / q }),
          12,
        );
      }
    }
  });

  it("follows a slow push, lags a quarter cycle in step, and opposes a fast one", () => {
    expect(steadyResponse(0, 5)).toEqual({ gain: 1, lag: 0 });
    for (const q of [0.5, 3, 40]) {
      expect(steadyResponse(1, q).gain).toBeCloseTo(q, 12);
      expect(deg(steadyResponse(1, q).lag)).toBeCloseTo(90, 12);
    }
    expect(deg(steadyResponse(50, 5).lag)).toBeGreaterThan(179);
    // Far above, the mass barely moves: gain falls as 1/ratio².
    expect(steadyResponse(50, 5).gain * 2500).toBeCloseTo(1, 2);
  });

  it("peaks just below the natural frequency, where a search finds it", () => {
    for (const q of [0.8, 1, 2, 10]) {
      const peak = resonancePeak(q)!;
      let best = 0;
      for (let r = 0; r < 2; r += 1e-4) {
        if (steadyResponse(r, q).gain > steadyResponse(best, q).gain) best = r;
      }
      expect(peak.ratio).toBeCloseTo(best, 3);
      expect(peak.gain).toBeCloseTo(q / Math.sqrt(1 - 1 / (4 * q * q)), 12);
    }
    expect(resonancePeak(1)!.ratio).toBeCloseTo(0.707, 3);
    expect(resonancePeak(2)!.ratio).toBeCloseTo(0.935, 3);
    expect(resonancePeak(5)!.ratio).toBeCloseTo(0.99, 3);
    expect(resonancePeak(0.7)).toBeNull();
  });

  it("is about 1/Q wide at half the peak energy", () => {
    for (const q of [2, 5, 10]) {
      const band = halfPowerBand(q)!;
      const peak = resonancePeak(q)!.gain;
      for (const r of [band.from, band.to]) {
        expect(steadyResponse(r, q).gain).toBeCloseTo(peak / Math.SQRT2, 9);
      }
      expect((band.to - band.from) * q).toBeGreaterThan(1);
      expect((band.to - band.from) * q).toBeLessThan(1.09);
    }
    const ten = halfPowerBand(10)!;
    expect(ten.to - ten.from).toBeCloseTo(0.1, 3);
    expect(halfPowerBand(1)).toBeNull();
  });
});

describe("build-up from rest", () => {
  it("satisfies the equation of motion and starts at rest", () => {
    for (const omega of [1.2, 2, 3.1]) {
      const o = { omega0: 2, omega, q: 6, hold: 0.3 };
      expect(drivenFromRest(0, o).x).toBeCloseTo(0, 12);
      expect(drivenFromRest(0, o).v).toBeCloseTo(0, 12);
      for (const t of [0.4, 3, 11]) {
        const h = 1e-4;
        const { x, v } = drivenFromRest(t, o);
        const next = drivenFromRest(t + h, o);
        const last = drivenFromRest(t - h, o);
        expect((next.x - last.x) / (2 * h)).toBeCloseTo(v, 6);
        const a = (next.v - last.v) / (2 * h);
        expect(a + (o.omega0 / o.q) * v + o.omega0 ** 2 * x).toBeCloseTo(
          o.omega0 ** 2 * o.hold * Math.sin(omega * t),
          6,
        );
      }
    }
  });

  it("with almost no friction grows by π times the hold angle each cycle", () => {
    const o = { omega0: 2 * Math.PI, omega: 2 * Math.PI, q: 1e7, hold: 1 };
    expect(Math.abs(drivenFromRest(5, o).x)).toBeCloseTo(5 * Math.PI, 3);
    expect(Math.abs(drivenFromRest(10, o).x)).toBeCloseTo(10 * Math.PI, 3);
  });
});

describe("the pushed swing", () => {
  const run = (perMinute: number, q: number) => pushedSwing(perMinute, q, 60, 2400);
  const widest = (perMinute: number, q: number) =>
    deg(Math.max(...run(perMinute, q).samples.map((s) => Math.abs(s.angle))));

  it("has ropes of 2.24 m for a free swing of 3 s, and 1.75° for a steady push", () => {
    expect(pendulumLength(PUSHED_SWING.period)).toBeCloseTo(2.24, 2);
    expect(deg(PUSHED_SWING.push / (PUSHED_SWING.mass * G))).toBeCloseTo(1.75, 2);
  });

  it("gives the angles quoted in the guide and the article", () => {
    expect(deg(run(20, 20).settled)).toBeCloseTo(35, 0);
    expect(deg(run(20, 10).settled)).toBeCloseTo(17.5, 1);
    expect(deg(run(18, 20).settled)).toBeCloseTo(9.0, 1);
    expect(deg(run(18, 10).settled)).toBeCloseTo(8.3, 1);
    expect(deg(run(10, 20).settled)).toBeCloseTo(2.3, 1);
    expect(widest(18, 20)).toBeCloseTo(12.8, 1);
    expect(widest(20, 20)).toBeGreaterThan(33);
  });

  it("settles when the push gives as much per cycle as friction takes", () => {
    const end = run(20, 10).samples.at(-1)!;
    expect(end.given).toBeCloseTo(19.3, 1);
    expect(end.lost).toBeCloseTo(end.given, 1);
    // 2π/Q of the stored energy
    const { mass, period } = PUSHED_SWING;
    const speed = ((2 * Math.PI) / period) * pendulumLength(period) * run(20, 10).settled;
    expect(end.lost).toBeCloseTo(((2 * Math.PI) / 10) * 0.5 * mass * speed * speed, 0);
  });

  it("balances energy: given minus lost is the change in what is stored", () => {
    const { mass, period } = PUSHED_SWING;
    const length = pendulumLength(period);
    const omega0 = (2 * Math.PI) / period;
    const q = 20;
    const o = { omega0, omega: (2 * Math.PI * 18) / 60, q, hold: PUSHED_SWING.push / (mass * G) };
    const stored = (t: number) => {
      const { x, v } = drivenFromRest(t, o);
      return 0.5 * mass * length * length * (v * v + omega0 * omega0 * x * x);
    };
    const t = 30;
    const s = run(18, q).samples[1200]!;
    expect(s.t).toBeCloseTo(t, 9);
    expect(s.given - s.lost).toBeCloseTo(stored(t) - stored(t - 60 / 18), 2);
  });

  it("lets an out-of-step push take energy back for a while", () => {
    expect(Math.min(...run(18, 20).samples.map((s) => s.given))).toBeLessThan(-0.5);
    expect(Math.min(...run(20, 20).samples.map((s) => s.given))).toBeGreaterThanOrEqual(-1e-9);
  });

  it("gives the frequencies in the article's table", () => {
    expect(42.5781 * 1.5).toBeCloseTo(63.9, 1);
    expect(1 / PUSHED_SWING.period).toBeCloseTo(0.33, 2);
  });
});
