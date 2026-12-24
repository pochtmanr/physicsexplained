import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";
import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { AberrationYearScene } from "@/components/physics/dictionary-foundations/aberration-year-scene";
import { BoostGridScene } from "@/components/physics/dictionary-foundations/boost-grid-scene";
import { DoubleStarLightScene } from "@/components/physics/dictionary-foundations/double-star-light-scene";
import { EventOrderScene } from "@/components/physics/dictionary-foundations/event-order-scene";
import { GalileanLimitScene } from "@/components/physics/dictionary-foundations/galilean-limit-scene";
import { GammaCurveScene } from "@/components/physics/dictionary-foundations/gamma-curve-scene";
import { LyingLightClockScene } from "@/components/physics/dictionary-foundations/lying-light-clock-scene";
import { MovingLampScene } from "@/components/physics/dictionary-foundations/moving-lamp-scene";
import { MuonMountainScene } from "@/components/physics/dictionary-foundations/muon-mountain-scene";
import { PassingCubePhotoScene } from "@/components/physics/dictionary-foundations/passing-cube-photo-scene";
import { TiltedTelescopeScene } from "@/components/physics/dictionary-foundations/tilted-telescope-scene";
import { TrainAndPlatformLengthScene } from "@/components/physics/dictionary-foundations/train-and-platform-length-scene";
import { LightClockScene } from "@/components/physics/einsteins-two-postulates/light-clock-scene";
import { TwoFrameLightningScene } from "@/components/physics/relative-simultaneity/two-frame-lightning-scene";

/** Every scene of the terms in dictionary-foundations-2 and -3 that belongs to a relativity article: no label may meet another or leave the canvas, whatever the controls say. */
type Box = { text: string; x: number; y: number; w: number; h: number };
let boxes: Box[] = [];
const target: Record<string, unknown> = { font: "11px x" };
const size = () => parseFloat(String(target.font));
const context = new Proxy(target, {
  get(t, name: string) {
    if (name in t) return t[name];
    if (name === "measureText")
      return (s: string) => ({ width: s.length * size() * 0.6, actualBoundingBoxAscent: size() * 0.75, actualBoundingBoxDescent: size() * 0.2 });
    return (...args: unknown[]) => {
      for (const a of args.flat()) if (typeof a === "number" && !Number.isFinite(a)) throw new Error(`${name}: ${args}`);
      if (name === "setTransform") boxes = [];
      if (name === "fillText") {
        const [text, x, y] = args as [string, number, number];
        boxes.push({ text, x, y, w: text.length * size() * 0.6, h: size() * 0.95 });
      }
    };
  },
  set(t, name: string, value) {
    t[name] = value;
    return true;
  },
});
let containerWidth = 640;
const show = (Scene: ComponentType, full?: { height: number; scale: number }) =>
  render(
    <NextIntlClientProvider locale="en" messages={{ scenes }}>
      <SceneViewContext.Provider value={{ expanded: !!full, availableHeight: full?.height ?? null, scale: full?.scale ?? 1 }}>
        <Scene />
      </SceneViewContext.Provider>
    </NextIntlClientProvider>,
  );
beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  vi.stubGlobal("ResizeObserver", class {
    constructor(private report: (e: unknown[]) => void) {}
    observe() { this.report([{ contentRect: { width: containerWidth }, borderBoxSize: [{ blockSize: containerWidth * 0.6 + 200 }] }]); }
    unobserve() {}
    disconnect() {}
  });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context as never);
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

const SIZES = [
  { name: "280", width: 280 }, { name: "390", width: 356 }, { name: "1280", width: 700 },
  { name: "full 1280", width: 800, full: { height: 620, scale: 1 } }, { name: "full 2560", width: 1500, full: { height: 1150, scale: 1.5 } },
];
const SCENES: Record<string, ComponentType> = { AberrationYearScene, BoostGridScene, DoubleStarLightScene, EventOrderScene, GalileanLimitScene, GammaCurveScene, LyingLightClockScene, MovingLampScene, MuonMountainScene, PassingCubePhotoScene, TiltedTelescopeScene, TrainAndPlatformLengthScene, LightClockScene, TwoFrameLightningScene };

function report(seen: Map<string, string>, state: string) {
  const canvas = document.querySelector("canvas")!;
  const [W, H] = [parseFloat(canvas.style.width), parseFloat(canvas.style.height)];
  const add = (k: string) => { if (!seen.has(k)) seen.set(k, state); };
  boxes.forEach((a, i) => {
    if (a.x < 0 || a.x + a.w > W || a.y - a.h / 2 < 0 || a.y + a.h / 2 > H) add(`OUTSIDE ${a.text}`);
    for (const b of boxes.slice(i + 1))
      if (a.x < b.x + b.w && b.x < a.x + a.w && Math.abs(a.y - b.y) < (a.h + b.h) / 2) add(`TEXT ${a.text} / ${b.text}`);
  });
}

describe.each(SIZES)("$name", ({ name, width, full }) => {
  it.each(Object.keys(SCENES))("%s", (key) => {
    containerWidth = width;
    show(SCENES[key], full);
    const seen = new Map<string, string>();
    const ranges = () => [...document.querySelectorAll<HTMLInputElement>("input[type=range]")];
    const buttons = () => [...document.querySelectorAll<HTMLButtonElement>("button")].filter((b) => !/play|pause|replay|loop/i.test(b.getAttribute("aria-label") ?? b.textContent ?? ""));
    const state = () => ranges().map((r) => r.value).join(",") + " " + buttons().filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => b.textContent).join("+");
    const sweep = () => {
      ranges().forEach((_, i) => {
        const r = ranges()[i];
        const [lo, hi, was] = [Number(r.min), Number(r.max), r.value];
        for (const s of [0, 0.25, 0.5, 0.75, 1]) { fireEvent.change(ranges()[i], { target: { value: String(lo + s * (hi - lo)) } }); report(seen, state());
          ranges().forEach((_, j) => { if (j === i) return; const q = ranges()[j]; const w2 = q.value; for (const z of [0, 0.5, 1]) { fireEvent.change(ranges()[j], { target: { value: String(Number(q.min) + z * (Number(q.max) - Number(q.min))) } }); report(seen, state()); } fireEvent.change(ranges()[j], { target: { value: w2 } }); });
        }
        fireEvent.change(ranges()[i], { target: { value: was } });
      });
    };
    report(seen, "start");
    sweep();
    buttons().forEach((_, i) => { fireEvent.click(buttons()[i]); report(seen, state()); sweep(); });
    expect(boxes.length).toBeGreaterThan(0);
    expect([...seen].map(([k, v]) => `${k} [${v}]`)).toEqual([]);
  }, 60000);
});
