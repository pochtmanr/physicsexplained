import { describe, expect, it } from "vitest";
import { sceneFont, type SceneTokens } from "@/components/physics/_shared/scene-tokens";
import play from "@/messages/en/play.json";
import { cycleLayout, cyclePicture, cycleScales, drawCycle, drawMolecules, moleculesLayout, shareNear, volumeAt, type Box, type CanvasLabels } from "./draw";
import { GasBox } from "./gas-box";
import { CYCLE_IDS, buildCycle, cycleAt } from "./physics";
import { PRESETS } from "./presets";
import { GRAPH_IDS, gasLabSchema, normaliseState, type GasLabState } from "./schema";

const strings = play["gas-lab"];
const labels = { ...strings.canvas, pace: "20 ps in 1 s", legs: strings.legs } as CanvasLabels;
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
const STAGES = [[294, 366], [364, 640], [322, 846], [718, 806], [398, 212], [566, 480], [834, 582], [2114, 1222]] as const;

function faultsOf(texts: readonly (Box & { text: string })[], W: number, H: number): string[] {
  const faults: string[] = [];
  texts.forEach((a, i) => {
    if (a.x < 0 || a.y < 0 || a.x + a.w > W || a.y + a.h > H) faults.push(`${a.text} off the canvas`);
    for (const b of texts.slice(i + 1)) {
      const apart = a.x + a.w <= b.x + 0.5 || b.x + b.w <= a.x + 0.5 || a.y + a.h <= b.y + 0.5 || b.y + b.h <= a.y + 0.5;
      if (!apart) faults.push(`${a.text} on ${b.text}`);
    }
  });
  return faults;
}

const loops: GasLabState[] = [
  ...Object.values(PRESETS).filter((p) => p.mode === "cycle").map((p) => normaliseState(gasLabSchema.parse(p))),
  ...CYCLE_IDS.flatMap((cycle) => [1.1, 3, 20].map((ratio) => normaliseState(gasLabSchema.parse({ mode: "cycle", cycle, ratio, tHot: 1500, amount: 0.05 })))),
];

describe("canvas labels", () => {
  it("stay on the canvas and off each other: molecules", () => {
    const faults = new Set<string>();
    for (const [id, preset] of Object.entries(PRESETS).filter(([, p]) => p.mode === "molecules")) {
      const state = gasLabSchema.parse(preset);
      const box = new GasBox(state);
      for (const time of [0, 60, 390]) {
        box.advance(time);
        for (const [W, H] of STAGES)
          for (const graph of GRAPH_IDS) {
            const { ctx, texts } = recorder();
            const parts = state.start !== "all" || state.partition !== "out";
            drawMolecules(ctx, tokens, W, H, { box, walls: "bath", graph, nominal: 300, parts, labels });
            for (const f of faultsOf(texts, W, H)) faults.add(`${id} ${W}×${H} ${graph}: ${f}`);
          }
      }
    }
    expect([...faults]).toEqual([]);
  });

  it("stay on the canvas and off each other: cycle", () => {
    const faults = new Set<string>();
    for (const state of loops) {
      const picture = cyclePicture(state, buildCycle(state));
      for (const [W, H] of STAGES)
        for (const share of [0, 0.3, 0.6, 0.9]) {
          const { ctx, texts } = recorder();
          drawCycle(ctx, tokens, W, H, { picture, share, labels });
          for (const f of faultsOf(texts, W, H)) faults.add(`${state.cycle} ${state.ratio} ${W}×${H}: ${f}`);
        }
    }
    expect([...faults]).toEqual([]);
  });
});

describe("the pointer", () => {
  it("reads the piston's place off the box", () => {
    const layout = moleculesLayout(834, 582, 1);
    expect(volumeAt(layout, layout.gas.x + layout.gas.w / 2)).toBeCloseTo(0.5, 12);
    expect(layout.gas.w).toBeCloseTo(2 * layout.gas.h, 9);
  });

  it("finds the nearest moment of the loop on both diagrams", () => {
    const state = loops[0];
    const cycle = buildCycle(state);
    const picture = cyclePicture(state, cycle);
    const layout = cycleLayout(834, 582, 1);
    const scales = cycleScales(layout, picture);
    for (const share of [0.1, 0.4, 0.65, 0.9])
      for (const at of [scales.pv, scales.ts]) {
        const q = at(cycleAt(cycle, share).state);
        expect(Math.abs(shareNear(layout, picture, q.x, q.y, 0)! - share)).toBeLessThan(0.01);
      }
    expect(shareNear(layout, picture, 5, 5, 0)).toBeNull();
  });
});
