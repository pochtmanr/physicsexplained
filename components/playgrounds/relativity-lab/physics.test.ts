import { describe, expect, it } from "vitest";
import { betaGap, gammaBetaFromEnergy } from "@/lib/physics/relativity/lorentz-factor";
import { acrossLightAt, alongLightAt, roundTripAcross, roundTripAlong } from "@/lib/physics/relativity/michelson-morley";
import { orderCanFlip } from "@/lib/physics/relativity/simultaneity";
import { trainLightning } from "@/lib/physics/relativity/train-lightning";
import {
  ARM,
  C,
  THEORY_IDS,
  TICK,
  clockReadings,
  clockVelocity,
  excessOf,
  flashAt,
  framesRun,
  intervalOf,
  kindOf,
  lossOf,
  lyingAt,
  lyingClock,
  markX,
  meeting,
  orderOf,
  toPlatform,
  toTrain,
  uprightAt,
  uprightPeriod,
  wholeTicks,
  type FramesSetup,
} from "./physics";

const US = 1e-6;
const setup = (change: Partial<FramesSetup> = {}): FramesSetup => ({ beta: 0.6, separation: 480, delay: 0, theory: "einstein", ...change });
const SETUPS = [
  setup(), setup({ beta: 0 }), setup({ beta: 0.8, delay: 600 }), setup({ beta: 0.35, separation: 900, delay: -430 }),
  setup({ separation: 0, delay: 300 }), setup({ separation: 0 }), setup({ beta: 9.94e-5 }),
];

describe("transformation", () => {
  it("matches a hand calculation: γ = 1.25 at 0.6c", () => {
    // t = 1 µs, x = 300 m: ct = 299.792 m, x′ = 1.25 (300 − 179.875) = 150.156 m, ct′ = 1.25 (299.792 − 180) = 149.741 m.
    const e = toTrain({ t: US, x: 300 }, 0.6, "einstein");
    expect(e.x).toBeCloseTo(150.156, 2);
    expect(C * e.t).toBeCloseTo(149.741, 2);
    expect(toTrain({ t: US, x: 300 }, 0.6, "galileo")).toEqual({ t: US, x: 300 - 0.6 * C * US });
  });

  it("is undone by its inverse under both sets of rules", () => {
    for (const theory of THEORY_IDS) {
      const back = toPlatform(toTrain({ t: 0.7 * US, x: -123 }, 0.73, theory), 0.73, theory);
      expect(back.x).toBeCloseTo(-123, 8);
      expect(back.t / US).toBeCloseTo(0.7, 10);
    }
  });

  it("keeps the interval, which Galileo's does not", () => {
    for (const s of SETUPS) {
      const { a, b } = framesRun(s).strikes;
      expect(Math.abs(intervalOf(a.train, b.train) - intervalOf(a.platform, b.platform))).toBeLessThan(1e-6);
      expect(kindOf(a.train, b.train)).toBe(kindOf(a.platform, b.platform));
    }
    const { a, b } = framesRun(setup({ delay: 300, theory: "galileo" })).strikes;
    // Δx′ = 480 − 0.6 · 300 = 300 m: s² goes from −140 400 to 0 m².
    expect(intervalOf(a.platform, b.platform)).toBeCloseTo(-140400, 5);
    expect(intervalOf(a.train, b.train)).toBeCloseTo(0, 5);
  });
});

describe("the strikes", () => {
  it("reproduce the train of FIG.05: front strike 1.20 µs earlier, flashes at 0.50 and 2.00 µs", () => {
    const run = framesRun(setup());
    const { a, b } = run.strikes;
    expect((a.train.t - b.train.t) / US).toBeCloseTo(1.2, 2);
    expect(b.train.x - a.train.x).toBeCloseTo(600, 8);
    expect(run.seen.train.b.platform.t / US).toBeCloseTo(0.5, 2);
    expect(run.seen.train.a.platform.t / US).toBeCloseTo(2, 2);
    const page = trainLightning(0.6, 600);
    expect(b.train.t).toBeCloseTo(page.train.strikeFront, 15);
    expect(a.train.t).toBeCloseTo(page.train.strikeRear, 15);
    expect(run.seen.train.b.train.t).toBeCloseTo(page.train.frontAtPassenger, 15);
    expect(run.seen.train.a.train.t).toBeCloseTo(page.train.rearAtPassenger, 15);
    expect(run.seen.platform.a.train.t).toBeCloseTo(page.train.bothAtPlatform, 15);
  });

  it("change order between frames only when no light can link them", () => {
    const order = (s: FramesSetup) => {
      const { a, b } = framesRun(s).strikes;
      return [kindOf(a.platform, b.platform), orderOf(a.platform, b.platform), orderOf(a.train, b.train)];
    };
    expect(order(setup())).toEqual(["spacelike", "together", "bFirst"]);
    expect(order(setup({ delay: 200 }))).toEqual(["spacelike", "aFirst", "bFirst"]);
    // Simultaneous on the train when cΔt = βΔx = 288 m.
    expect(order(setup({ delay: 288 }))).toEqual(["spacelike", "aFirst", "together"]);
    expect(order(setup({ delay: 400 }))).toEqual(["spacelike", "aFirst", "aFirst"]);
    expect(order(setup({ delay: 480 }))).toEqual(["lightlike", "aFirst", "aFirst"]);
    expect(order(setup({ delay: 500, beta: 0.8 }))).toEqual(["timelike", "aFirst", "aFirst"]);
    expect(order(setup({ separation: 0 }))).toEqual(["same", "together", "together"]);
    expect(order(setup({ delay: 200, theory: "galileo" }))).toEqual(["spacelike", "aFirst", "aFirst"]);
    expect(orderCanFlip(200 / C, 480)).toBe(true);
    expect(orderCanFlip(500 / C, 480)).toBe(false);
  });
});

describe("light", () => {
  it("moves at c in both of Einstein's pictures, and reaches each observer where the transformation says", () => {
    for (const s of SETUPS) {
      const run = framesRun(s);
      for (const id of ["a", "b"] as const) {
        const inTrain = run.strikes[id].train;
        // Worked out inside the train's frame: the passenger rests, the platform observer moves at −v.
        const passenger = meeting(inTrain, 0);
        const waiting = meeting(inTrain, -s.beta * C);
        expect(run.seen.train[id].train.t).toBeCloseTo(passenger.t, 14);
        expect(run.seen.train[id].train.x).toBeCloseTo(0, 6);
        expect(run.seen.platform[id].train.t).toBeCloseTo(waiting.t, 14);
        expect(run.seen.platform[id].train.x).toBeCloseTo(waiting.x, 6);
        for (const frame of ["platform", "train"] as const) {
          const t = inTrain.t + run.strikes[id].platform.t + 5 * US;
          const flash = flashAt(run, id, frame, t)!;
          expect(flash.x).toBeCloseTo(run.strikes[id][frame].x, 9);
          expect(flash.r / (t - run.strikes[id][frame].t)).toBeCloseTo(C, 3);
          // The circle meets each observer at the very moment they are said to see it.
          const seen = run.seen[frame][id][frame];
          expect(flashAt(run, id, frame, seen.t + 1e-20)?.r ?? 0).toBeCloseTo(Math.abs(run.strikes[id][frame].x), 5);
        }
      }
    }
  });

  it("runs at c − v and c + v in Galileo's train", () => {
    const run = framesRun(setup({ theory: "galileo" }));
    const flash = flashAt(run, "a", "train", US)!;
    const from = run.strikes.a.train.x;
    expect((flash.x + flash.r - from) / US).toBeCloseTo(0.4 * C, 2);
    expect((flash.x - flash.r - from) / US).toBeCloseTo(-1.6 * C, 2);
    // It still reaches the passenger when the platform says so.
    const t = run.seen.train.a.train.t;
    const at = flashAt(run, "a", "train", t)!;
    expect(at.x + at.r).toBeCloseTo(0, 6);
  });
});

describe("the pictures", () => {
  it("bring the marks of the two bodies together when the lightning strikes", () => {
    for (const base of SETUPS) {
      for (const theory of THEORY_IDS) {
        const run = framesRun({ ...base, theory });
        for (const id of ["a", "b"] as const) {
          for (const frame of ["platform", "train"] as const) {
            const e = run.strikes[id];
            for (const home of ["platform", "train"] as const) {
              expect(markX(run.setup, e[home].x, home, frame, e[frame].t)).toBeCloseTo(e[frame].x, 6);
            }
          }
        }
      }
    }
  });

  it("cover every event of the run", () => {
    for (const s of SETUPS) {
      const run = framesRun(s);
      const events = [run.strikes.a, run.strikes.b, ...Object.values(run.seen).flatMap((o) => [o.a, o.b])];
      for (const e of events) for (const t of [e.platform.t, e.train.t]) {
        expect(t).toBeGreaterThan(run.start);
        expect(t).toBeLessThan(run.end);
      }
    }
  });
});

describe("the light clocks", () => {
  it("tick every 10.007 ns at rest and γ times slower when they move", () => {
    expect(TICK * 1e9).toBeCloseTo(10.007, 3);
    for (const [beta, g] of [[0, 1], [0.6, 1.25], [0.8, 5 / 3], [0.9952, 10.2185]]) {
      expect(uprightPeriod(beta * C) / TICK).toBeCloseTo(g, 4);
      expect(lyingClock(beta * C, true).period / TICK).toBeCloseTo(g, 4);
      expect(1 + excessOf(beta)).toBeCloseTo(g, 4);
    }
  });

  it("have unequal legs along the motion: 0.5 and 2 times the leg at rest at 0.6c", () => {
    // Arm 1.2 m: 1.2/0.4c = 3 m of light travel, 1.2/1.6c = 0.75 m; at rest 1.5 m each.
    const { arm, out, back } = lyingClock(0.6 * C, true);
    expect(arm).toBeCloseTo(1.2, 12);
    expect(C * out).toBeCloseTo(3, 9);
    expect(C * back).toBeCloseTo(0.75, 9);
  });

  it("fall out of step by a further factor γ without contraction", () => {
    const v = 0.6 * C;
    expect(lyingClock(v, false).period / uprightPeriod(v)).toBeCloseTo(1.25, 12);
  });

  it("send light at c along both arms, whichever way the clock moves", () => {
    for (const v of [0, 0.6 * C, -0.6 * C]) {
      for (const contracted of [true, false]) {
        const clock = lyingClock(v, contracted);
        for (const t of [0.1, 1.3, 2.7, 4.4].map((n) => n * TICK)) {
          const dt = 1e-6 * TICK;
          const p = uprightAt(t, v);
          const q = uprightAt(t + dt, v);
          expect(Math.hypot(q.x - p.x, q.y - p.y) / dt / C).toBeCloseTo(1, 6);
          expect(Math.abs(lyingAt(t + dt, v, clock).x - lyingAt(t, v, clock).x) / dt / C).toBeCloseTo(1, 6);
        }
        // The light turns at the far mirror and comes home to the corner.
        expect(lyingAt(clock.out, v, clock).x).toBeCloseTo(v * clock.out + clock.arm, 9);
        expect(lyingAt(clock.period * (1 - 1e-12), v, clock).x).toBeCloseTo(v * clock.period, 6);
      }
    }
    expect(uprightAt(TICK / 2, 0).y).toBeCloseTo(ARM, 12);
  });

  it("are the interferometer of FIG.03, with and without contraction", () => {
    for (const beta of [29.8e3 / C, 0.6, 0.9]) {
      const v = beta * C;
      expect(uprightPeriod(v) / roundTripAcross(ARM, beta)).toBeCloseTo(1, 12);
      for (const contracted of [true, false]) {
        const clock = lyingClock(v, contracted);
        expect(clock.period / roundTripAlong(clock.arm, beta)).toBeCloseTo(1, 12);
        expect(clock.arm / ARM).toBeCloseTo(contracted ? Math.sqrt(1 - beta * beta) : 1, 12);
        for (const part of [0.1, 0.45, 0.7, 0.95]) {
          // The page counts time in ARM/c and lengths in arms at rest.
          const t = part * clock.period;
          expect(lyingAt(t, v, clock).x / ARM).toBeCloseTo(alongLightAt((C * t) / ARM, beta, clock.arm / ARM).x, 9);
          const up = part * uprightPeriod(v);
          const page = acrossLightAt((C * up) / ARM, beta);
          expect(uprightAt(up, v).x / ARM).toBeCloseTo(page.x, 9);
          expect(uprightAt(up, v).y / ARM).toBeCloseTo(page.y, 9);
        }
      }
    }
  });

  it("are each slow for the other", () => {
    const state = { clockBeta: 0.8, lying: true, contracted: true };
    for (const [rest, moving] of [["a", "b"], ["b", "a"]] as const) {
      const v = clockVelocity({ ...state, rest }, moving);
      expect(clockVelocity({ ...state, rest }, rest)).toBe(0);
      expect(wholeTicks(uprightAt(5 * TICK, v).ticks)).toBe(3);
      expect(wholeTicks(lyingAt(5 * TICK, v, lyingClock(v, true)).ticks)).toBe(3);
    }
  });

  it("keep their digits at both ends of the range", () => {
    // β²/2 at 250.83 m/s is 3.5003 × 10⁻¹³.
    expect(excessOf(250.8333 / C) / 3.5003e-13).toBeCloseTo(1, 4);
    expect(lossOf(86400, 7660 / C) * 1e6).toBeCloseTo(28.2, 1);
    const p = gammaBetaFromEnergy(6.8e12 * 1.602176634e-19, 1.67262192595e-27);
    expect(1 + excessOf(1 - betaGap(p))).toBeCloseTo(7247.4, 0);
    const r = clockReadings({ clockBeta: 0, rest: "a", lying: true, contracted: false });
    expect(r.lossPerDay).toBe(0);
    expect(r.lying.period).toBeCloseTo(TICK, 20);
  });
});
