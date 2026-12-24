import { describe, expect, it } from "vitest";
import { sceneFont, type SceneTokens } from "@/components/physics/_shared/scene-tokens";
import play from "@/messages/en/play.json";
import {
  clockLayout,
  diagramView,
  draggedTo,
  drawClock,
  drawFrames,
  framesLayout,
  gripAt,
  laneView,
  pictureView,
  seenBy,
  type Box,
} from "./draw";
import { C, CLOCK_IDS, RUN_TICKS, TICK, clockVelocity, framesRun, type FramesSetup } from "./physics";
import { PRESETS, caseBeta } from "./presets";
import { relativityLabSchema } from "./schema";

const labels = { ...play["relativity-lab"].canvas, pace: "slowed 3.1 × 10⁶ times" };
const colors = new Proxy({}, { get: () => "#808080" });
const tokens = new Proxy({} as SceneTokens, {
  get: (_, key: string) =>
    key === "scale" ? 1 : key === "colors" ? colors : key.startsWith("font") ? sceneFont(key === "fontHudLarge" ? 13 : key === "fontHud" ? 12 : 11) : "#808080",
});

/** Collects every text with the box it fills, in a typeface whose letters are 0.6 of its size wide. */
function recorder() {
  const texts: (Box & { text: string })[] = [];
  const saved: string[] = [];
  const state: Record<string, unknown> = { font: "11px m" };
  const size = () => parseFloat(/([\d.]+)px/.exec(String(state.font))![1]);
  const ctx = new Proxy(state, {
    get: (t, key: string) => {
      if (key === "save") return () => saved.push(String(t.font));
      if (key === "restore") return () => (t.font = saved.pop());
      if (key === "measureText") return (text: string) => ({ width: text.length * size() * 0.6 });
      if (key === "fillText") {
        return (text: string, x: number, y: number) =>
          texts.push({ text, x, y: y - size() * 0.42, w: text.length * size() * 0.6, h: size() * 0.84 });
      }
      return t[key] ?? (() => undefined);
    },
    set: (t, key: string, value) => ((t[key] = value), true),
  });
  return { ctx: ctx as unknown as CanvasRenderingContext2D, texts };
}

/** Stage sizes in windows 320 to 2560 px wide, a phone on its side among them. */
const STAGES = [[294, 366], [364, 640], [322, 846], [718, 806], [398, 212], [566, 480], [834, 582], [2114, 1222]];
const cases = { slow: 0.00003, muons: 0.9952 };
const setup = (change: Partial<FramesSetup> = {}): FramesSetup => ({ beta: 0.6, separation: 480, delay: 0, theory: "einstein", ...change });

function faultsOf(texts: (Box & { text: string })[], W: number, H: number, where: string): string[] {
  const faults: string[] = [];
  texts.forEach((a, i) => {
    if (a.x < 0 || a.y < 0 || a.x + a.w > W || a.y + a.h > H) faults.push(`${where}: ${a.text} off the canvas`);
    for (const b of texts.slice(i + 1)) {
      const apart = a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y;
      if (!apart) faults.push(`${where}: ${a.text} on ${b.text}`);
    }
  });
  return faults;
}

describe("canvas labels", () => {
  it("stay on the canvas and apart, and the ones that matter are always there", () => {
    const faults: string[] = [];
    const states = [...Object.values(PRESETS), { separation: 0, delay: 200 }, { beta: 0.8, separation: 900, delay: 600 }, { theory: "galileo" }, { mode: "clock", rest: "b" }, { mode: "clock", clockBeta: 0, lying: false }];
    states.forEach((change, n) => {
      const state = relativityLabSchema.parse(change);
      for (const [W, H] of STAGES) {
        for (const share of [0, 0.2, 0.4, 0.55, 0.7, 0.85, 1]) {
          const { ctx, texts } = recorder();
          if (state.mode === "frames") drawFrames(ctx, tokens, W, H, { run: framesRun(state), share, labels });
          else drawClock(ctx, tokens, W, H, { setup: state, share, labels, cases });
          const where = `${n} ${W}×${H} at ${share}`;
          faults.push(...faultsOf(texts, W, H, where));
          const written = texts.map((q) => q.text);
          const needed = state.mode === "frames"
            ? [labels.platformFrame, labels.trainFrame, labels.pace, "ct", "x", "A"]
            : [labels.pace, "γ", "β", labels.protons, labels.muons, labels.slowCases];
          for (const text of needed) if (!written.includes(text)) faults.push(`${where}: no ${text}`);
          if (state.mode === "clock" && written.filter((q) => q.startsWith("clock ")).length !== 2) faults.push(`${where}: clock names`);
        }
      }
    });
    expect(faults).toEqual([]);
  });
});

describe("layouts", () => {
  const within = (box: Box, W: number, H: number) => box.x >= 0 && box.y >= -1e-9 && box.x + box.w <= W && box.y + box.h <= H - 20 && box.w > 0 && box.h > 0;
  const apart = (a: Box, b: Box) => a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y;

  it("keep the parts of both benches on the canvas and apart", () => {
    for (const [W, H] of STAGES) {
      const f = framesLayout(W, H, 1);
      const c = clockLayout(W, H, 1);
      for (const [x, y, z] of [[f.pictures.platform, f.pictures.train, f.diagram], [c.lanes.a, c.lanes.b, c.graph]]) {
        for (const box of [x, y, z]) expect(within(box, W, H)).toBe(true);
        expect(apart(x, y) && apart(y, z) && apart(x, z)).toBe(true);
      }
      // The diagram stays large enough to take hold of, and each picture has room for both bodies.
      expect(Math.min(f.diagram.w, f.diagram.h)).toBeGreaterThan(150);
      expect(f.pictures.train.h).toBeGreaterThan(65);
    }
  });

  it("hold every place a strike can be dragged to", () => {
    for (const [W, H] of STAGES) {
      const { diagram } = framesLayout(W, H, 1);
      const view = diagramView(diagram);
      expect(view.X(450)).toBeLessThan(diagram.x + diagram.w);
      expect(view.X(-450)).toBeGreaterThan(diagram.x);
      expect(view.Y(-300)).toBeLessThan(diagram.y + diagram.h);
      expect(view.Y(300)).toBeGreaterThan(diagram.y);
      expect(view.X(100) - view.X(0)).toBeCloseTo(view.Y(0) - view.Y(100), 9);
      const back = view.at(view.X(77), view.Y(-31));
      expect(back.x).toBeCloseTo(77, 8);
      expect(back.ct).toBeCloseTo(-31, 8);
    }
  });

  it("show the whole way of the moving clock, whichever is at rest", () => {
    for (const rest of CLOCK_IDS) {
      for (const clockBeta of [0, 0.6, 0.99, caseBeta("proton")]) {
        const state = { clockBeta, rest, lying: true, contracted: true };
        const lane = clockLayout(294, 366, 1).lanes.a;
        const view = laneView(state, lane, 1);
        const moving = rest === "a" ? "b" : "a";
        for (const t of [0, RUN_TICKS * TICK]) {
          const x = view.origin + clockVelocity(state, moving) * t * view.px;
          expect(x).toBeGreaterThan(lane.x);
          expect(x).toBeLessThan(lane.x + lane.w);
        }
      }
    }
  });

  it("draw both pictures to one scale, with the last arrival in view", () => {
    const run = framesRun(setup({ beta: 0.8 }));
    const view = pictureView(run, 350, 1);
    for (const frame of ["platform", "train"] as const) {
      const other = frame === "platform" ? "train" : "platform";
      for (const id of ["a", "b"] as const) {
        expect(Math.abs((run.seen[other][id][frame].x - view.middle[frame]) * view.px)).toBeLessThan(175);
      }
    }
  });
});

describe("holding the diagram", () => {
  const run = framesRun(setup());
  const view = diagramView({ x: 0, y: 0, w: 620, h: 620 });

  it("takes the nearest strike, else the time, and nothing outside", () => {
    expect(gripAt(view, run, view.X(-240) + 5, view.Y(0), 16)).toEqual({ on: "a" });
    expect(gripAt(view, run, view.X(240), view.Y(0) + 9, 16)).toEqual({ on: "b" });
    expect(gripAt(view, run, view.X(0), view.Y(200), 16)).toEqual({ on: "time" });
    expect(gripAt(view, run, 900, 10, 16)).toBeNull();
  });

  it("turns a drag into the distance and the delay, inside their ranges", () => {
    expect(draggedTo("a", -240, -100)).toEqual({ separation: 480, delay: 200 });
    expect(draggedTo("b", 240, -100)).toEqual({ separation: 480, delay: -200 });
    expect(draggedTo("a", 50, 999)).toEqual({ separation: 0, delay: -600 });
  });

  it("names the flashes in the order they are seen", () => {
    const { a, b } = run.seen.train;
    expect(seenBy(run, "train", "platform", b.platform.t - 1e-9)).toBe("");
    expect(seenBy(run, "train", "platform", b.platform.t + 1e-9)).toBe("B");
    expect(seenBy(run, "train", "train", a.train.t + 1e-9)).toBe("B, A");
    expect(seenBy(run, "platform", "platform", 250 / C)).toBe("A = B");
    expect(seenBy(run, "platform", "train", run.end)).toBe("A = B");
  });
});
