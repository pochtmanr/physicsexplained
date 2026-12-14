import { describe, expect, it } from "vitest";
import { middleCrossings, shmPeriod, shmState, springOmega } from "@/lib/physics/shm-motion";
import { simpleHarmonicOscillator as article } from "@/lib/content/term-articles/simple-harmonic-oscillator";

/** Period found by stepping x″ = force(x) from rest at `amplitude` (RK4), s. */
function steppedPeriod(amplitude: number, accel: (x: number) => number): number {
  const h = 1e-4;
  let x = amplitude;
  let v = 0;
  for (let i = 0; ; i++) {
    const k1 = accel(x);
    const k2 = accel(x + (h / 2) * v);
    const k3 = accel(x + (h / 2) * v + (h * h * k1) / 4);
    const k4 = accel(x + h * v + (h * h * k2) / 2);
    const next = x + h * v + (h * h * (k1 + k2 + k3)) / 6;
    // A quarter of the cycle runs from release to the first pass of the middle.
    if (next <= 0) return 4 * h * (i + x / (x - next));
    v += (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6;
    x = next;
  }
}

describe("simple harmonic motion", () => {
  it("has the period a step-by-step solution of F = −kx gives, at every amplitude", () => {
    const period = shmPeriod(springOmega(0.5, 10));
    for (const amplitude of [0.02, 0.06, 0.08]) {
      expect(steppedPeriod(amplitude, (x) => (-10 * x) / 0.5)).toBeCloseTo(period, 5);
    }
  });

  it("loses equal times for other force laws, as T ∝ A^((1−n)/2)", () => {
    const ratio = (n: number) => {
      const accel = (x: number) => -Math.sign(x) * Math.abs(x) ** n;
      return steppedPeriod(2, accel) / steppedPeriod(1, accel);
    };
    expect(ratio(3)).toBeCloseTo(0.5, 3);
    expect(ratio(1)).toBeCloseTo(1, 4);
    expect(ratio(0)).toBeCloseTo(Math.SQRT2, 3);
  });

  it("starts at rest at +A, and v and a are the slopes of x and v", () => {
    const omega = 5;
    const h = 1e-5;
    expect(shmState(0, 0.08, omega)).toEqual({ x: 0.08, v: -0, a: -2 });
    for (const t of [0.1, 0.37, 0.8, 1.9]) {
      const before = shmState(t - h, 0.08, omega);
      const after = shmState(t + h, 0.08, omega);
      const at = shmState(t, 0.08, omega);
      expect((after.x - before.x) / (2 * h)).toBeCloseTo(at.v, 7);
      expect((after.v - before.v) / (2 * h)).toBeCloseTo(at.a, 7);
    }
  });

  it("keeps ½mv² + ½kx² at ½kA²", () => {
    const omega = springOmega(0.5, 10);
    for (let t = 0; t < 3; t += 0.05) {
      const { x, v } = shmState(t, 0.06, omega);
      expect(0.25 * v * v + 5 * x * x).toBeCloseTo(5 * 0.06 ** 2, 12);
    }
  });

  it("has the velocity a quarter period ahead and the acceleration opposite", () => {
    const period = 1.2;
    const omega = (2 * Math.PI) / period;
    for (const t of [0.1, 0.5, 1.1]) {
      const now = shmState(t, 1, omega);
      expect(now.v / omega).toBeCloseTo(shmState(t + period / 4, 1, omega).x, 9);
      expect(now.a / omega ** 2).toBeCloseTo(-now.x, 12);
    }
  });

  it("passes the middle at the marked times, for every amplitude", () => {
    const period = shmPeriod(springOmega(0.2, 20));
    const times = middleCrossings(period, 6);
    expect(times).toHaveLength(19);
    for (const t of times) {
      for (const a of [2, 8]) expect(shmState(t, a, springOmega(0.2, 20)).x).toBeCloseTo(0, 9);
    }
  });

  it("gives the numbers quoted in the guides and the article", () => {
    const T = (m: number, k: number) => shmPeriod(springOmega(m, k)).toFixed(2);
    expect([T(0.5, 10), T(0.5, 5), T(0.5, 20), T(1, 20)]).toEqual(["1.40", "1.99", "0.99", "1.40"]);
    expect((6 * springOmega(0.5, 10)).toFixed(1)).toBe("26.8");
    expect((2 * springOmega(0.5, 10)).toFixed(1)).toBe("8.9");
    const w = (period: number) => (2 * Math.PI) / period;
    expect(shmState(0.3, 0.08, w(1.2)).v.toFixed(2)).toBe("-0.42");
    expect(shmState(0.6, 0.08, w(1.2)).a.toFixed(2)).toBe("2.19");
    expect([2, 1].map((p) => (0.08 * w(p)).toFixed(2))).toEqual(["0.25", "0.50"]);
    expect([2, 1].map((p) => (0.08 * w(p) ** 2).toFixed(2))).toEqual(["0.79", "3.16"]);

    const cell = (row: number, column: number) => article.table.rows[row]![column];
    expect(cell(1, 3)).toBe(`${(2 * Math.PI * Math.sqrt(1 / 9.80665)).toFixed(2)} s`);
    expect(cell(2, 2)).toBe(`${(springOmega(0.5, 10) / (2 * Math.PI)).toFixed(2)} Hz`);
    expect(cell(4, 2)).toBe(
      `${(1 / (2 * Math.PI * Math.sqrt(1e-3 * 1e-6)) / 1000).toFixed(2)} kHz`,
    );
    expect(cell(5, 3)).toBe(`${(1e6 / 32768).toFixed(1)} µs`);
    // ωe of CO is 2169.81 per cm (NIST); the frequency is c times that.
    const co = 2169.81358 * 100 * 299792458;
    expect(cell(6, 2)).toBe(`${(co / 1e13).toFixed(2)} × 10¹³ Hz`);
    expect(cell(6, 3)).toBe(`${(1e14 / co).toFixed(2)} × 10⁻¹⁴ s`);
  });
});
