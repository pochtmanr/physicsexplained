import { describe, expect, it } from "vitest";
import { dampedFree } from "@/lib/physics/damped-oscillator";
import { exactPendulumState, smallAngleOmega } from "@/lib/physics/pendulum";
import {
  energyShare,
  limitCycle,
  oscillatorPath,
  oscillatorPattern,
  pendulumMotion,
  pendulumPath,
  speedOnCurve,
  springEnergyRatio,
  stateOnPath,
  turningAngle,
  wrapAngle,
  type Oscillator,
} from "@/lib/physics/phase-portrait";

const L = 1;
const W = Math.PI;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

describe("pendulum in the phase plane", () => {
  it("matches the exact solution for a release from rest", () => {
    for (const a of [5, 30, 90, 150, 175]) {
      const path = pendulumPath({ x: rad(a), v: 0 }, L, 10);
      for (const t of [0, 0.37, 1, 4.2, 9.9]) {
        const exact = exactPendulumState({ t, theta0: rad(a), L });
        const s = stateOnPath(path, t);
        expect(s.x, `${a}° at ${t}`).toBeCloseTo(exact.theta, 3);
        expect(s.v).toBeCloseTo(exact.thetaDot, 3);
      }
    }
  });

  it("keeps its energy, swinging or going round", () => {
    for (const start of [{ x: 0, v: 6.25 }, { x: 0, v: 6.3 }, { x: 1, v: -8 }, { x: Math.PI, v: 8 }]) {
      const share = energyShare(start, L);
      for (const p of pendulumPath(start, L, 10).points) {
        expect(Math.abs(energyShare(p, L) - share)).toBeLessThan(1e-6);
      }
    }
  });

  it("travels right above the axis and left below it: clockwise", () => {
    const { points } = pendulumPath({ x: rad(90), v: 0 }, L, 10);
    // Released at rest on the right, it first moves down the picture.
    expect(points[10]!.v).toBeLessThan(0);
    expect(points[10]!.x).toBeLessThan(rad(90));
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1]!;
      const b = points[i]!;
      // Cross product of two successive points: negative means clockwise.
      expect(a.x * b.v - a.v * b.x).toBeLessThan(0);
      if (a.v > 0 && b.v > 0) expect(b.x).toBeGreaterThan(a.x);
      if (a.v < 0 && b.v < 0) expect(b.x).toBeLessThan(a.x);
    }
  });

  it("has the separatrix at 2√(g/L)·cos(θ/2)", () => {
    const top = 2 * smallAngleOmega(L);
    expect(top).toBeCloseTo(6.263, 3);
    for (const a of [0, 60, 120, 180]) {
      expect(speedOnCurve(rad(a), 1, L)).toBeCloseTo(top * Math.cos(rad(a) / 2), 6);
    }
    expect(speedOnCurve(rad(60), energyShare({ x: rad(30), v: 0 }, L), L)).toBeNull();
  });

  it("sorts the starts", () => {
    const motion = (a: number, v: number) => pendulumMotion({ x: rad(a), v }, L);
    expect(motion(0, 0)).toBe("rest");
    expect(motion(180, 0)).toBe("balance");
    expect(motion(0, 6.25)).toBe("swing");
    expect(motion(0, 6.3)).toBe("over");
    expect(motion(0, -6.3)).toBe("overBack");
    expect(motion(179, 0)).toBe("swing");
  });

  it("gives the numbers quoted in the article and the guide", () => {
    const share = (v: number) => energyShare({ x: 0, v }, L);
    expect((share(6.25) * 100).toFixed(1)).toBe("99.6");
    expect((share(6.3) * 100).toFixed(1)).toBe("101.2");
    expect(deg(turningAngle(share(6.25))).toFixed(0)).toBe("173");
    expect((energyShare({ x: rad(30), v: 0 }, L) * 100).toFixed(1)).toBe("6.7");
    // 30° released at rest: fastest at the bottom.
    expect(speedOnCurve(0, energyShare({ x: rad(30), v: 0 }, L), L)!.toFixed(2)).toBe("1.62");
    // 6.30 rad/s at the bottom leaves this much at the top.
    expect(speedOnCurve(Math.PI, share(6.3), L)!.toFixed(2)).toBe("0.68");
    // The plot holds the fastest start the sliders allow.
    expect(speedOnCurve(0, energyShare({ x: Math.PI, v: 8 }, L), L)!).toBeLessThan(10.5);
  });

  it("wraps angles", () => {
    expect(wrapAngle(rad(190))).toBeCloseTo(rad(-170), 9);
    expect(wrapAngle(rad(-550))).toBeCloseTo(rad(170), 9);
    expect(wrapAngle(Math.PI)).toBe(Math.PI);
    expect(wrapAngle(rad(45))).toBeCloseTo(rad(45), 9);
  });
});

describe("oscillators in the phase plane", () => {
  const friction = (strength: number): Oscillator => ({ kind: "friction", strength, omega0: W });
  const driven = (strength: number): Oscillator => ({ kind: "selfDriven", strength, omega0: W });

  it("matches the known solution with friction in every regime", () => {
    for (const c of [0, 0.2, 1, 2, 2.5, 3]) {
      const path = oscillatorPath({ x: 4, v: 0 }, friction(c), 12);
      for (const t of [0.3, 1, 3, 8]) {
        const x = dampedFree(t, 4, { omega0: W, gamma: c * W });
        expect(stateOnPath(path, t).x, `c=${c} t=${t}`).toBeCloseTo(x, 3);
      }
    }
  });

  it("closes the loop without friction and never overshoots from c = 2", () => {
    const loop = stateOnPath(oscillatorPath({ x: 4, v: 0 }, friction(0), 2), 2);
    expect(loop.x).toBeCloseTo(4, 5);
    expect(loop.v).toBeCloseTo(0, 4);
    for (const c of [2, 2.5, 3]) {
      for (const p of oscillatorPath({ x: 4, v: 0 }, friction(c), 12).points) {
        expect(p.x).toBeGreaterThanOrEqual(0);
      }
    }
    expect([0, 0.05, 1.95, 2, 3].map((c) => oscillatorPattern(friction(c)))).toEqual([
      "loops",
      "spiral",
      "spiral",
      "direct",
      "direct",
    ]);
  });

  it("brings inside and outside starts to one limit cycle", () => {
    for (const mu of [0.5, 1, 3]) {
      const reach = Math.max(...limitCycle(driven(mu)).map((p) => p.x));
      for (const x of [1, 4]) {
        const late = oscillatorPath({ x, v: 0 }, driven(mu), 60).points.slice(-60 * 12);
        expect(Math.max(...late.map((p) => p.x)), `mu=${mu} x=${x}`).toBeCloseTo(reach, 2);
      }
    }
    expect(limitCycle(driven(0))).toEqual([]);
  });

  it("agrees with published van der Pol values", () => {
    // At μ = 1 the amplitude is 2.0086 and the period 6.6633/ω₀.
    const turn = limitCycle(driven(1));
    expect(Math.max(...turn.map((p) => p.x))).toBeCloseTo(2.0086, 3);
    expect(turn.length / 240).toBeCloseTo(6.6633 / W, 2);
  });

  it("stays inside the plot at every setting", () => {
    for (let c = 0; c <= 2.501; c += 0.05) {
      for (const o of [friction(c), driven(c)]) {
        for (const x of [1, 4]) {
          const { points } = oscillatorPath({ x, v: 0 }, o, 12);
          expect(Math.max(...points.map((p) => Math.abs(p.x)))).toBeLessThan(5);
          expect(Math.max(...points.map((p) => Math.abs(p.v)))).toBeLessThan(5 * W);
        }
      }
    }
  });

  it("gives the numbers quoted in the guide", () => {
    const start = { x: 4, v: 0 };
    const left = (c: number, t: number) =>
      springEnergyRatio(stateOnPath(oscillatorPath(start, friction(c), 12), t), start, W) * 100;
    // One turn takes 2 s.
    expect(left(0.2, 2).toFixed(0)).toBe("28");
    expect(left(0.2, 4).toFixed(0)).toBe("8");
    expect(left(0, 12).toFixed(0)).toBe("100");
    // Twice the limit amplitude at the start: both end near a quarter.
    for (const x of [1, 4]) {
      const end = stateOnPath(oscillatorPath({ x, v: 0 }, driven(0.5), 12), 12);
      expect((springEnergyRatio(end, start, W) * 100).toFixed(0)).toBe("25");
    }
  });
});
