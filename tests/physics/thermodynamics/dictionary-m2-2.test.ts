import { describe, expect, it } from "vitest";
import { pistonCrossings, pistonState, pistonWork, pressureStep, type PistonRun } from "@/lib/physics/thermodynamics/moving-piston";
import { outsidePressure, roundTrip } from "@/lib/physics/thermodynamics/round-trip";
import { airAsLoad, liftPiston } from "@/lib/physics/thermodynamics/loaded-piston";
import { workUnderCurve } from "@/lib/physics/thermodynamics/pv-plot";
import { gasState } from "@/lib/physics/thermodynamics/pv-paths";

const run = (speed: number): PistonRun => ({ speed, length: 0.1, endLength: 0.05, P0: 101325, a0: 347.2, gamma: 1.4 });

describe("moving piston", () => {
  it("matches the shock tables: Mach 2 gives a pressure ratio of 4.5 and a density ratio of 2.667", () => {
    // Behind a Mach 2 shock in air the gas moves at 1.25 a.
    const s = pressureStep(1, 1, 1, 1.25, 1.4);
    expect(s.S).toBeCloseTo(2, 6);
    expect(s.P).toBeCloseTo(4.5, 6);
    expect(s.rho).toBeCloseTo(8 / 3, 6);
    expect(s.a).toBeCloseTo(Math.sqrt(1.6875), 4);
  });
  it("a gentle push gives the sound-wave step ΔP/P = γu/a", () => {
    expect((pressureStep(1, 1, 1, 1e-5, 1.4).P - 1) / 1.4e-5).toBeCloseTo(1, 3);
  });
  it("conserves mass and energy at every arrival of a step", () => {
    const r = run(60);
    const list = pistonCrossings(r);
    let W = 0;
    list.slice(0, -1).forEach((c) => {
      W += (c.outward ? c.behind.P : c.ahead.P) * r.speed * (c.t1 - c.t0);
      const L = r.length - r.speed * c.t1;
      expect(c.behind.rho * L).toBeCloseTo(r.length, 9);
      const rho0 = (r.gamma * r.P0) / r.a0 ** 2;
      const v = c.outward ? r.speed : 0;
      const E = (c.behind.P * L) / 0.4 + 0.5 * rho0 * r.length * v * v;
      expect(E / ((r.P0 * r.length) / 0.4 + W)).toBeCloseTo(1, 9);
    });
  });
  it("mass is conserved in the middle of a crossing, both ways", () => {
    const r = run(80);
    const list = pistonCrossings(r);
    for (const c of list.slice(0, 3)) {
      const s = pistonState(r, list, (c.t0 + c.t1) / 2);
      expect(s.atWall.rho * s.step + s.atPiston.rho * (s.length - s.step)).toBeCloseTo(r.length, 9);
    }
  });
  it("closes on the adiabat when slow, and costs more when fast", () => {
    const extra = (u: number) => {
      const w = pistonWork(run(u), pistonCrossings(run(u)));
      return w.actual / w.slow - 1;
    };
    const rows = [1, 3, 10, 30, 100, 200, 300].map((u) => {
      const l = pistonCrossings(run(u));
      const e = l[l.length - 1];
      const s = pistonState(run(u), l, 0.05 / u);
      return [u, l.length, +(extra(u) * 100).toFixed(4), Math.round(s.atPiston.P / 100) / 10, Math.round(s.atWall.P / 100) / 10, Math.round(e.t1 * 1e6)].join("  ");
    });
    if (process.env.SHOW) console.log(rows.join("\n"));
    expect(Math.abs(extra(1))).toBeLessThan(0.001);
    expect(extra(300)).toBeGreaterThan(extra(100));
    expect(extra(100)).toBeGreaterThan(extra(30));
    for (const u of [1, 10, 100, 300]) expect(extra(u)).toBeGreaterThan(0);
  });
});

describe("round trip", () => {
  const trip = (N: number, f: number) => roundTrip(1, 300, 0.01, 0.025, N, f);
  it("agrees with the topic page for single steps", () => {
    expect(trip(1, 0).got).toBeCloseTo(1496.6, 0);
    expect(trip(1, 0).paid).toBeCloseTo(3741.5, 0);
    expect(trip(1, 0).lost).toBeCloseTo(2245, 0);
    expect(trip(1, 0).entropy).toBeCloseTo(7.48, 2);
  });
  it("vanishes only when slow and without friction", () => {
    if (process.env.SHOW) for (const [N, f] of [[1, 0], [2, 0], [5, 0], [10, 0], [50, 0], [100, 0], [1, 1e4], [50, 1e4], [100, 1e4], [100, 4e4]]) console.log(N, f, trip(N, f));
    expect(trip(1e6, 0).lost).toBeLessThan(0.01);
    expect(trip(1e6, 1e4).lost).toBeCloseTo(300, 1);
  });
  it("is the area between the two staircases", () => {
    const out = workUnderCurve(outsidePressure(1, 300, 0.01, 0.025, 4, 5000));
    const back = workUnderCurve(outsidePressure(1, 300, 0.025, 0.01, 4, 5000));
    expect(out).toBeCloseTo(trip(4, 5000).got, 6);
    expect(-back).toBeCloseTo(trip(4, 5000).paid, 6);
    expect(gasState(300, 0.025).P).toBeGreaterThan(4e4);
  });
});

describe("loaded piston", () => {
  it("splits the work: 50 kg, 100 cm², 20 cm", () => {
    const w = liftPiston(50, 0.01, 0.2);
    expect(w.pressure).toBeCloseTo(150358, 0);
    expect(w.onLoad).toBeCloseTo(98.07, 2);
    expect(w.onAir).toBeCloseTo(202.65, 2);
    expect(w.work).toBeCloseTo(w.onLoad + w.onAir, 9);
    expect(airAsLoad(0.01)).toBeCloseTo(103.3, 1);
  });
});
