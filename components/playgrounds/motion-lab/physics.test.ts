import { describe, expect, it } from "vitest";
import { dragRange, terminalSpeedOf } from "@/lib/physics/projectile-drag";
import {
  AIR,
  FLIGHT_MAX,
  GRAVITY,
  WEIGHTLESS_MAX,
  dragPerMass,
  flightAt,
  forcesAt,
  launchReadings,
  mechanicalEnergy,
  rk4,
  signedSpin,
  simulateLaunch,
  slideAt,
  slideOf,
  slideReadings,
  terminalSpeed,
  thinned,
  type LaunchSetup,
  type TurntableSetup,
} from "./physics";

const ball: LaunchSetup = {
  speed: 45, angle: 45, height: 0, mass: 0.145, diameter: 0.074, dragCoefficient: 0.35, gravity: "earth", air: "sea",
};
const read = (s: LaunchSetup) => launchReadings(s, simulateLaunch(s));

describe("places", () => {
  it("has the module's gravities and air densities", () => {
    expect(GRAVITY).toEqual({ earth: 9.80665, moon: 1.62, mars: 3.71, none: 0 });
    expect(AIR.sea).toBe(1.204);
    expect(AIR.thin).toBeCloseTo(0.413, 2); // standard atmosphere, 10 km: 0.4135 kg/m³
  });
});

describe("a throw without air", () => {
  it("follows the parabola", () => {
    const s: LaunchSetup = { ...ball, speed: 20, angle: 30, height: 15, air: "none" };
    // 15 + 10 t − 4.903325 t² = 0
    const t = (10 + Math.sqrt(100 + 4 * 4.903325 * 15)) / (2 * 4.903325);
    const r = read(s);
    expect(r.time).toBeCloseTo(t, 8);
    expect(r.range).toBeCloseTo(20 * Math.cos(Math.PI / 6) * t, 7);
    expect(r.peak).toBeCloseTo(15 + 100 / (2 * 9.80665), 5);
    expect(r.peakTime).toBeCloseTo(10 / 9.80665, 6);
    expect(r.impactSpeed).toBeCloseTo(Math.sqrt(400 + 2 * 9.80665 * 15), 7);
    expect(r.terminal).toBe(Infinity);
    expect(r.lost).toBe(0);
  });

  it("conserves energy all the way", () => {
    const s: LaunchSetup = { ...ball, height: 30, air: "none" };
    const flight = simulateLaunch(s);
    const start = mechanicalEnergy(s, flight.samples[0]);
    for (const sample of flight.samples) expect(mechanicalEnergy(s, sample) / start).toBeCloseTo(1, 9);
  });

  it("does not depend on mass or size", () => {
    const heavy = read({ ...ball, air: "none", mass: 100, diameter: 1 });
    const light = read({ ...ball, air: "none", mass: 0.003 });
    expect(heavy.range).toBe(light.range);
  });
});

describe("a throw through air", () => {
  it("falls from rest as v = v_t tanh(g t / v_t)", () => {
    const s: LaunchSetup = { ...ball, speed: 0, height: 200 };
    const vt = terminalSpeed(s);
    const flight = simulateLaunch(s);
    const g = 9.80665;
    for (const t of [0.5, 2.337, 5]) {
      const at = flightAt(flight, t);
      expect(at.vy).toBeCloseTo(-vt * Math.tanh((g * t) / vt), 6);
      expect(at.y).toBeCloseTo(200 - ((vt * vt) / g) * Math.log(Math.cosh((g * t) / vt)), 6);
    }
    // Landing: cosh(g t / v_t) = exp(g h / v_t²)
    expect(flight.duration).toBeCloseTo((vt / g) * Math.acosh(Math.exp((g * 200) / vt ** 2)), 6);
  });

  it("loses exactly the work done by drag", () => {
    for (const s of [ball, { ...ball, height: 300, angle: -20 }, { ...ball, mass: 0.003, diameter: 0.3 }]) {
      const flight = simulateLaunch(s);
      const start = mechanicalEnergy(s, flight.samples[0]);
      for (const at of [flight.samples[Math.floor(flight.samples.length / 2)], flight.samples[flight.samples.length - 1]]) {
        expect((mechanicalEnergy(s, at) + at.lost) / start).toBeCloseTo(1, 4);
      }
    }
  });

  it("agrees with the figure of the projectile article", () => {
    const terminal = terminalSpeedOf(ball);
    expect(terminalSpeed(ball)).toBeCloseTo(terminal, 9);
    expect(read(ball).range).toBeCloseTo(dragRange(45, Math.PI / 4, terminal), 4);
  });

  it("has fourth-order steps: half the step, about a sixteenth of the error", () => {
    const k = dragPerMass(ball);
    const run = (n: number) => {
      let s: Parameters<typeof rk4>[0] = [0, 0, 30, 30, 0];
      for (let i = 0; i < n; i++) s = rk4(s, 2 / n, 9.80665, k);
      return s[0];
    };
    const exact = run(2000);
    const ratio = Math.abs(run(8) - exact) / Math.abs(run(16) - exact);
    expect(ratio).toBeGreaterThan(12);
    expect(ratio).toBeLessThan(22);
  });

  it("never shows a speed between two samples that the body did not have", () => {
    // Drag stops this body within a millisecond, a tenth of the time between samples.
    const s: LaunchSetup = { ...ball, speed: 100, angle: 90, mass: 0.003, diameter: 1.2, dragCoefficient: 1.5 };
    const flight = simulateLaunch(s);
    for (let i = 0; i <= 40; i++) {
      const at = flightAt(flight, i * 0.0005);
      expect(Math.hypot(at.vx, at.vy)).toBeLessThanOrEqual(100);
    }
    // Straight up against v² drag: h = ln(1 + k v²/g) / 2k.
    const k = dragPerMass(s);
    expect(launchReadings(s, flight).peak).toBeCloseTo(Math.log(1 + (k * 1e4) / 9.80665) / (2 * k), 5);
  });

  it("keeps the energy balance for a light body that starts almost at rest", () => {
    const s: LaunchSetup = { ...ball, speed: 0.1, angle: 90, mass: 0.003, diameter: 1.2, dragCoefficient: 1.5 };
    const { samples } = simulateLaunch(s);
    const last = samples[samples.length - 1];
    expect((mechanicalEnergy(s, last) + last.lost) / mechanicalEnergy(s, samples[0])).toBeCloseTo(1, 5);
  });

  it("stays finite for the lightest, widest body at full speed", () => {
    const s: LaunchSetup = { ...ball, speed: 100, height: 1000, mass: 0.003, diameter: 1.2, dragCoefficient: 1.5 };
    const flight = simulateLaunch(s);
    expect(flight.landed).toBe(false);
    expect(flight.duration).toBeCloseTo(FLIGHT_MAX, 6);
    const last = flight.samples[flight.samples.length - 1];
    expect(-last.vy).toBeCloseTo(terminalSpeed(s), 4);
    expect(thinned(flight).length).toBeLessThanOrEqual(360);
  });
});

describe("edge cases of a launch", () => {
  it("has no flight when the body starts on the ground and does not leave it", () => {
    for (const angle of [0, -30]) {
      const flight = simulateLaunch({ ...ball, angle });
      expect(flight).toMatchObject({ duration: 0, landed: true });
      expect(flightAt(flight, 1)).toBe(flight.samples[0]);
    }
  });

  it("runs straight on without gravity or air", () => {
    const flight = simulateLaunch({ ...ball, speed: 10, angle: 0, height: 2, gravity: "none", air: "none" });
    expect(flight.landed).toBe(false);
    expect(flight.duration).toBeCloseTo(WEIGHTLESS_MAX, 9);
    expect(flightAt(flight, 4)).toMatchObject({ y: 2 });
    expect(flightAt(flight, 4).x).toBeCloseTo(40, 9);
  });

  it("goes straight up and comes back to the same place", () => {
    expect(read({ ...ball, angle: 90 }).range).toBeCloseTo(0, 9);
  });
});

describe("forces", () => {
  it("add up, balance at the terminal speed, and oppose the motion", () => {
    const vt = terminalSpeed(ball);
    const falling = forcesAt(ball, { vx: 0, vy: -vt });
    expect(falling.net.y).toBeCloseTo(0, 12);
    const f = forcesAt(ball, { vx: 30, vy: 40 });
    expect(f.net).toEqual({ x: f.weight.x + f.drag.x, y: f.weight.y + f.drag.y });
    expect(f.drag.x / f.drag.y).toBeCloseTo(30 / 40, 12);
    // ½ · 1.204 · 0.35 · π · 0.037² · 50² = 2.2654 N
    expect(Math.hypot(f.drag.x, f.drag.y)).toBeCloseTo(2.2654, 3);
  });

  it("give the acceleration of the run when divided by the mass", () => {
    const at = flightAt(simulateLaunch(ball), 1);
    const { net } = forcesAt(ball, at);
    expect(net.x / ball.mass).toBeCloseTo(at.ax, 6);
    expect(net.y / ball.mass).toBeCloseTo(at.ay, 6);
  });
});

/* ------------------------------------------------------------- turntable */

const disc: TurntableSetup = { disc: 1.5, start: 0.9, push: 3, heading: 150, spin: 2, sense: "ccw" };

describe("the turntable", () => {
  it("adds the velocity of the disc to the push", () => {
    // Push 3 m/s at 150°: (−2.598, 1.5); disc under the puck: 2 · 0.9 = 1.8 along y.
    const { velocity } = slideOf(disc);
    expect(velocity.x).toBeCloseTo(-2.598, 3);
    expect(velocity.y).toBeCloseTo(3.3, 9);
    const back = slideOf({ ...disc, sense: "cw" });
    expect(back.velocity.y).toBeCloseTo(-0.3, 9);
    expect(signedSpin({ spin: 2, sense: "cw" })).toBe(-2);
  });

  it("ends at the rim", () => {
    const slide = slideOf(disc);
    const { outside, onDisc } = slideAt(slide, slide.duration);
    expect(slide.leaves).toBe(true);
    expect(Math.hypot(outside.x, outside.y)).toBeCloseTo(1.5, 9);
    expect(Math.hypot(onDisc.x, onDisc.y)).toBeCloseTo(1.5, 9);
  });

  it("starts on the disc with the push itself as velocity", () => {
    const { discVelocity } = slideAt(slideOf(disc), 0);
    expect(Math.hypot(discVelocity.x, discVelocity.y)).toBeCloseTo(3, 9);
  });

  it("bends on the disc exactly as the two fictitious forces say", () => {
    for (const sense of ["ccw", "cw"] as const) {
      const slide = slideOf({ ...disc, sense });
      const h = 1e-4;
      const t = 0.3;
      const [a, b, c] = [t - h, t, t + h].map((at) => slideAt(slide, at));
      for (const axis of ["x", "y"] as const) {
        const measured = (a.onDisc[axis] - 2 * b.onDisc[axis] + c.onDisc[axis]) / h ** 2;
        expect(measured).toBeCloseTo(b.centrifugal[axis] + b.coriolis[axis], 4);
        expect((c.onDisc[axis] - a.onDisc[axis]) / (2 * h)).toBeCloseTo(b.discVelocity[axis], 5);
      }
    }
  });

  it("keeps v²/2 − ω²r²/2 on the disc: the Coriolis force does no work", () => {
    const slide = slideOf(disc);
    const jacobi = (t: number) => {
      const s = slideAt(slide, t);
      return s.discVelocity.x ** 2 + s.discVelocity.y ** 2 - 4 * (s.onDisc.x ** 2 + s.onDisc.y ** 2);
    };
    expect(jacobi(slide.duration)).toBeCloseTo(jacobi(0), 9);
  });

  it("a puck pushed back at the speed of the disc rests outside and circles on the disc", () => {
    // Coriolis 2ωv inward against centrifugal ω²r outward leaves ω²r inward: a circle.
    const slide = slideOf({ ...disc, push: 1.8, heading: -90 });
    expect(slide).toMatchObject({ velocity: { x: 0, y: 0 }, leaves: false });
    expect(slide.duration).toBeCloseTo(3 * Math.PI, 9); // three turns at 2 rad/s
    const s = slideAt(slide, 1);
    expect(Math.hypot(s.onDisc.x, s.onDisc.y)).toBeCloseTo(0.9, 12);
    expect(Math.hypot(s.coriolis.x, s.coriolis.y)).toBeCloseTo(7.2, 9);
    expect(Math.hypot(s.centrifugal.x, s.centrifugal.y)).toBeCloseTo(3.6, 9);
  });

  it("has no fictitious forces on a disc at rest", () => {
    const s: TurntableSetup = { ...disc, spin: 0, push: 1, heading: 0 };
    const at = slideAt(slideOf(s), 0.2);
    expect(at.onDisc.x).toBeCloseTo(1.1, 12);
    expect(at.onDisc.y).toBeCloseTo(0, 12);
    expect(slideReadings(s, slideOf(s))).toMatchObject({ startCentrifugal: 0, startCoriolis: 0, turns: 0 });
  });

  it("stops the clock for a puck that never moves", () => {
    const slide = slideOf({ ...disc, start: 0, push: 0 });
    expect(slide.leaves).toBe(false);
    expect(Number.isFinite(slide.duration)).toBe(true);
  });
});
