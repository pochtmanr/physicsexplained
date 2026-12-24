import { describe, expect, it } from "vitest";
import { sceneFont, type SceneTokens } from "@/components/physics/_shared/scene-tokens";
import play from "@/messages/en/play.json";
import {
  drawCutGraphs,
  drawEnergyGraph,
  drawField,
  drawInstruments,
  drawParticle,
  fieldPicture,
  graphBoxes,
  handleAt,
  headingHandle,
  labLayout,
  radiusHandle,
  runPicture,
  shareAt,
  sourcesFor,
  toPixel,
  toWorld,
  type Box,
} from "./draw";
import { WORLD } from "./physics";
import { PRESETS } from "./presets";
import { electricFieldLabSchema, normaliseState } from "./schema";

const labels = play["electric-field-lab"].canvas;
const colors = new Proxy({}, { get: () => "#808080" });
const tokens = new Proxy({} as SceneTokens, {
  get: (_, key: string) =>
    key === "scale" ? 1 : key === "colors" ? colors : key.startsWith("font") ? sceneFont(key === "fontHud" ? 12 : 11) : "#808080",
});

/** Collects every text with the box it fills, in a typeface whose letters are 0.6 of its size wide. */
function recorder() {
  const texts: (Box & { text: string })[] = [];
  const state: Record<string, unknown> = { font: "11px m" };
  const size = () => parseFloat(/([\d.]+)px/.exec(String(state.font))![1]);
  const ctx = new Proxy(state, {
    get: (t, key: string) => {
      if (key === "measureText") {
        return (text: string) => ({ width: text.length * size() * 0.6, actualBoundingBoxAscent: size() * 0.74, actualBoundingBoxDescent: size() * 0.2 });
      }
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
const STAGES = [[294, 366], [364, 640], [718, 806], [398, 212], [566, 480], [834, 582], [2114, 1222]];

describe("canvas labels", () => {
  it("stay on the canvas and off each other in every preset", () => {
    const faults: string[] = [];
    for (const [id, preset] of Object.entries(PRESETS)) {
      for (const cut of [false, true]) {
        const state = normaliseState(electricFieldLabSchema.parse({ ...preset, cut, arrows: true, map: true }));
        const sources = sourcesFor(state);
        const run = state.mode === "path" ? runPicture(state, sources) : null;
        if (run && cut) continue;
        for (const [W, H] of STAGES) {
          const layout = labLayout(W, H, 1, run !== null || cut);
          const { ctx, texts } = recorder();
          drawField(ctx, tokens, W, H, layout, fieldPicture(state, sources, layout.view), state, labels, 0, run ? "slowed 1.2 × 10⁸ times" : "");
          if (run) {
            drawParticle(ctx, tokens, layout, run, sources, state, labels, 0.5);
            drawEnergyGraph(ctx, tokens, W, H, layout.graph!, run, state, labels, 0.5);
          } else {
            drawInstruments(ctx, tokens, layout, sources, state, 0.5);
            if (cut) drawCutGraphs(ctx, tokens, W, H, layout.graph!, state, sources, labels, 0.5);
          }
          const where = `${id} ${cut ? "with graph " : ""}${W}×${H}`;
          texts.forEach((a, i) => {
            if (a.x < 0 || a.y < -0.5 || a.x + a.w > W || a.y + a.h > H + 0.5) faults.push(`${where}: ${a.text} off the canvas`);
            for (const b of texts.slice(i + 1)) {
              const apart = a.x + a.w <= b.x + 0.5 || b.x + b.w <= a.x + 0.5 || a.y + a.h <= b.y + 0.5 || b.y + b.h <= a.y + 0.5;
              if (!apart) faults.push(`${where}: ${a.text} on ${b.text}`);
            }
          });
        }
      }
    }
    expect(faults).toEqual([]);
  });
});

describe("layout and handles", () => {
  const state = electricFieldLabSchema.parse({ loop: true });
  const layout = labLayout(700, 560, 1, false);

  it("keeps the whole plane in view and turns pixels back into places", () => {
    for (const [W, H] of STAGES) {
      for (const graph of [false, true]) {
        const l = labLayout(W, H, 1, graph);
        for (const p of [{ x: WORLD.x, y: WORLD.y }, { x: -WORLD.x, y: -WORLD.y }]) {
          const at = toPixel(l, p);
          expect(at.x >= l.field.x && at.x <= l.field.x + l.field.w && at.y >= l.field.y && at.y <= l.field.y + l.field.h).toBe(true);
          expect(toWorld(l, at.x, at.y).x).toBeCloseTo(p.x, 9);
        }
      }
    }
  });

  it("finds the nearest thing within reach", () => {
    const at = (p: { x: number; y: number }, dx = 0) => {
      const q = toPixel(layout, p);
      return handleAt(layout, state, 1, q.x + dx, q.y, 16);
    };
    expect(at(state.charges[1], 5)).toEqual({ kind: "charge", index: 1 });
    expect(at(state.a)).toEqual({ kind: "a" });
    expect(at(radiusHandle(state.ring))).toEqual({ kind: "radius" });
    expect(at({ x: state.ring.x, y: state.ring.y + state.ring.r })).toEqual({ kind: "ring" });
    expect(at({ x: 9, y: -7 })).toBeNull();
    const path = { ...state, mode: "path" as const, heading: 90 };
    const knob = headingHandle(layout, path, 1);
    expect(handleAt(layout, path, 1, knob.x, knob.y, 16)).toEqual({ kind: "heading" });
    expect(knob.y).toBeLessThan(toPixel(layout, path.start).y);
  });

  it("reads the share of a graph under the pointer", () => {
    const boxes = graphBoxes({ x: 400, y: 0, w: 300, h: 500 }, 1, 2);
    expect(shareAt(boxes, boxes[0].x + boxes[0].w / 2, 200)).toBeCloseTo(0.5, 9);
    expect(shareAt(boxes, 100, 200)).toBeNull();
    expect(shareAt(boxes, boxes[0].x - 5, 200)).toBe(0);
  });
});
