import { describe, expect, it } from "vitest";
import { sceneFont, type SceneTokens } from "@/components/physics/_shared/scene-tokens";
import en from "@/messages/en/play.json";
import he from "@/messages/he/play.json";
import { drawMagnet, drawWater, magnetLayout, mapLines, mapScales, temperatureAt, waterLayout, type Box, type CanvasLabels } from "./draw";
import { SUBSTANCE_IDS, heat, pressureOf } from "./heating";
import { Magnet, SIZE_IDS } from "./physics";
import { PRESETS } from "./presets";
import { phaseLabSchema } from "./schema";

const all = [en, he].map((play) => ({ ...play["phase-lab"].canvas, legs: play["phase-lab"].legs }) as CanvasLabels);
const colors = new Proxy({}, { get: () => "#808080" });
const tokensAt = (scale: number) =>
  new Proxy({} as SceneTokens, {
    get: (_, key: string) => (key === "scale" ? scale : key === "colors" ? colors : key.startsWith("font") ? sceneFont(key === "fontHud" ? 12 : 11, scale) : "#808080"),
  });

/** Collects every text with the box it fills, in a typeface whose letters are 0.6 of its size wide. */
function recorder() {
  const texts: (Box & { text: string })[] = [];
  const state: Record<string, unknown> = { font: "11px m" };
  const size = () => parseFloat(/([\d.]+)px/.exec(String(state.font))![1]);
  const ctx = new Proxy(state, {
    get: (t, key: string) => {
      if (key === "measureText") return (text: string) => ({ width: text.length * size() * 0.6, actualBoundingBoxAscent: size() * 0.74, actualBoundingBoxDescent: size() * 0.2 });
      if (key === "fillText")
        return (text: string, x: number, y: number) => texts.push({ text, x, y: y - size() * 0.42, w: text.length * size() * 0.6, h: size() * 0.84 });
      return t[key] ?? (() => undefined);
    },
    set: (t, key: string, value) => ((t[key] = value), true),
  });
  return { ctx: ctx as unknown as CanvasRenderingContext2D, texts };
}

/** Stage sizes in windows 320 to 2560 px wide, a phone on its side among them, with the scale of each. */
const STAGES = [[294, 366, 1], [364, 640, 1], [322, 846, 1], [718, 806, 1], [398, 212, 1], [566, 480, 1], [834, 582, 1], [1300, 800, 1.24], [2114, 1222, 1.5]] as const;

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

describe("canvas labels", () => {
  it("stay on the canvas and off each other: water", () => {
    const faults = new Set<string>();
    const pressures = [...Object.values(PRESETS).filter((p) => p.mode === "water").map((p) => pressureOf(phaseLabSchema.parse(p))), 611, 612, 2e3, 5.3e5, 7.3e6, 2.2e7, 5e7];
    for (const substance of SUBSTANCE_IDS) {
      const lines = mapLines(substance);
      for (const pressure of pressures) {
        if (substance === "co2" && pressure < 2000) continue;
        const heating = heat(substance, pressure);
        for (const [W, H, scale] of STAGES)
          for (const labels of all)
            for (const share of [0, 0.1, 0.5, 1]) {
              const { ctx, texts } = recorder();
              drawWater(ctx, tokensAt(scale), W, H, { heating, lines, share, labels });
              for (const f of faultsOf(texts, W, H)) faults.add(`${substance} ${pressure} ${W}×${H}: ${f}`);
            }
      }
    }
    expect([...faults]).toEqual([]);
  });

  it("stay on the canvas and off each other: magnet", () => {
    const faults = new Set<string>();
    for (const size of SIZE_IDS) {
      const magnet = new Magnet({ size, start: "random", temperature: 2.1, field: 0 });
      for (const sweeps of [0, 100, 1000]) {
        if (size === "128" && sweeps > 100) continue;
        magnet.advance(sweeps);
        for (const [W, H, scale] of STAGES)
          for (const labels of all) {
            const { ctx, texts } = recorder();
            drawMagnet(ctx, tokensAt(scale), W, H, { magnet, labels });
            for (const f of faultsOf(texts, W, H)) faults.add(`${size} ${W}×${H}: ${f}`);
          }
      }
    }
    expect([...faults]).toEqual([]);
  });

  it("name the phases and the critical temperature on every screen", () => {
    for (const [W, H, scale] of STAGES) {
      const water = recorder();
      drawWater(water.ctx, tokensAt(scale), W, H, { heating: heat("water", 101325), lines: mapLines("water"), share: 0, labels: all[0] });
      expect(water.texts.map((t) => t.text), `${W}×${H}`).toEqual(expect.arrayContaining(["solid", "liquid", "gas", "100.0 °C"]));
      const magnet = recorder();
      drawMagnet(magnet.ctx, tokensAt(scale), W, H, { magnet: new Magnet({ size: "16", start: "up", temperature: 2, field: 0 }), labels: all[0] });
      expect(magnet.texts.map((t) => t.text), `${W}×${H}`).toContain("T_c = 2.269");
    }
  });
});

describe("the layout", () => {
  it("keeps every part on the canvas and the lattice square", () => {
    for (const [W, H, scale] of STAGES) {
      const { lattice, graphs } = magnetLayout(W, H, scale);
      const { strip, map, curve } = waterLayout(W, H, scale);
      expect(lattice.w).toBeCloseTo(lattice.h, 9);
      expect(lattice.w).toBeGreaterThan(130);
      for (const box of [lattice, ...graphs, map, ...(curve ? [curve] : []), ...(strip ? [strip] : [])]) {
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.x + box.w).toBeLessThanOrEqual(W);
        expect(box.y + box.h).toBeLessThanOrEqual(H);
      }
      expect(map.w).toBeGreaterThan(130);
      expect(map.h).toBeGreaterThan(90);
    }
  });

  it("reads the map and the temperature axis back", () => {
    const layout = waterLayout(834, 582, 1);
    const scales = mapScales(layout, "water");
    expect(scales.T(scales.X(373.15))).toBeCloseTo(373.15, 9);
    expect(scales.P(scales.Y(101325))).toBeCloseTo(101325, 6);
    const magnet = magnetLayout(834, 582, 1);
    const [box] = magnet.graphs;
    expect(temperatureAt(magnet, box.x + box.w / 2, box.y + 5)).toBeCloseTo(2.5, 9);
    expect(temperatureAt(magnet, 2, 2)).toBeNull();
  });
});
