// The figures of "The Michelson-Morley experiment": every canvas label stays
// inside the drawing and clear of the others, on a phone, on a laptop and in
// full view, at every button and both ends of every slider; and the readouts
// give the numbers the article quotes.
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { AetherWindAttemptScene } from "@/components/physics/michelson-morley/aether-wind-attempt-scene";
import { FringePredictionVsDataScene } from "@/components/physics/michelson-morley/fringe-prediction-vs-data-scene";
import { InterferometerApparatusScene } from "@/components/physics/michelson-morley/interferometer-apparatus-scene";
import { InterferometerArmsScene } from "@/components/physics/michelson-morley/interferometer-arms-scene";

interface Box { text: string; x0: number; x1: number; y0: number; y1: number }
let boxes: Box[] = [];
let boxWidth = 640;
let frame: FrameRequestCallback | null = null;

beforeAll(() => {
  // Text is measured as monospace: 0.6 em wide.
  const state: Record<string, unknown> = { font: "12px x", textAlign: "left", textBaseline: "middle" };
  const size = () => parseFloat(String(state.font));
  const ctx = new Proxy(state, {
    get: (s, prop: string) => {
      if (prop === "measureText") {
        return (text: string) => ({ width: text.length * size() * 0.6, actualBoundingBoxAscent: size() * 0.4, actualBoundingBoxDescent: size() * 0.4 });
      }
      if (prop === "setTransform") return () => { boxes = []; };
      if (prop === "fillText") {
        return (text: string, x: number, y: number) => {
          const w = text.length * size() * 0.6;
          const x0 = s.textAlign === "center" ? x - w / 2 : s.textAlign === "right" || s.textAlign === "end" ? x - w : x;
          boxes.push({ text, x0, x1: x0 + w, y0: y - size() * 0.4, y1: y + size() * 0.4 });
        };
      }
      return prop in s ? s[prop] : () => {};
    },
    set: (s, prop: string, value) => { s[prop] = value; return true; },
  }) as unknown as CanvasRenderingContext2D;
  HTMLCanvasElement.prototype.getContext = (() => ctx) as never;
  class SizedObserver {
    constructor(private cb: ResizeObserverCallback) {}
    observe(target: Element) {
      this.cb([{ target, contentRect: { width: boxWidth }, borderBoxSize: [{ blockSize: 0 }] } as never], this as never);
    }
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", SizedObserver);
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
});

beforeEach(() => {
  frame = null;
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => { frame = cb; return 1; });
  vi.stubGlobal("cancelAnimationFrame", () => { frame = null; });
});
afterEach(cleanup);

function problems(width: number): string[] {
  const out: string[] = [];
  boxes.forEach((a, i) => {
    if (a.x0 < -0.5 || a.x1 > width + 0.5) out.push(`outside: ${a.text}`);
    for (const b of boxes.slice(i + 1)) {
      if (a.x0 < b.x1 - 0.5 && b.x0 < a.x1 - 0.5 && a.y0 < b.y1 - 0.5 && b.y0 < a.y1 - 0.5) out.push(`${a.text} × ${b.text}`);
    }
  });
  return out;
}

const VIEWS = [
  { name: "320 px phone", width: 288, view: { expanded: false, availableHeight: null, scale: 1 } },
  { name: "390 px phone", width: 358, view: { expanded: false, availableHeight: null, scale: 1 } },
  { name: "1280 px, inline", width: 640, view: { expanded: false, availableHeight: null, scale: 1 } },
  { name: "phone, full view", width: 340, view: { expanded: true, availableHeight: 560, scale: 1 } },
  { name: "1280 px, full view", width: 800, view: { expanded: true, availableHeight: 560, scale: 1 } },
  { name: "2560 px, full view", width: 1400, view: { expanded: true, availableHeight: 1000, scale: 1.5 } },
];
const SCENES = { InterferometerApparatusScene, InterferometerArmsScene, FringePredictionVsDataScene, AetherWindAttemptScene };

function mount(Scene: () => React.ReactElement, { width, view }: (typeof VIEWS)[number]) {
  boxWidth = width;
  return render(
    <NextIntlClientProvider locale="en" messages={{ scenes }}>
      <SceneViewContext.Provider value={view}><Scene /></SceneViewContext.Provider>
    </NextIntlClientProvider>,
  );
}

const sliders = (root: HTMLElement) => Array.from(root.querySelectorAll<HTMLInputElement>("input[type=range]"));
/** Moves the slider at `index`, counted from the top. */
const slide = (root: HTMLElement, index: number, value: number) =>
  fireEvent.change(sliders(root)[index], { target: { value: String(value) } });
/** The buttons under the figure, without play and replay. */
const presets = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLButtonElement>("button")).filter((b) => /\d m|speed|half|Shorten|Magnify|rest|Worst/.test(b.textContent ?? ""));
const press = (root: HTMLElement, text: string) => fireEvent.click(presets(root).find((b) => b.textContent === text)!);
const read = (root: HTMLElement) => root.querySelector("dl")!.textContent!;

describe.each(Object.entries(SCENES))("%s", (_name, Scene) => {
  it.each(VIEWS)("keeps its labels apart: $name", (v) => {
    const { container } = mount(Scene, v);
    const found = new Set<string>();
    const look = () => {
      expect(boxes.length).toBeGreaterThan(0);
      problems(v.width).forEach((p) => found.add(p));
    };
    look();
    const run = () => {
      for (let now = 1000, k = 0; frame && k < 130; k++, now += 100) {
        const cb = frame;
        frame = null;
        act(() => cb(now));
        look();
      }
    };
    run();
    for (const button of presets(container)) {
      fireEvent.click(button);
      look();
      run();
    }
    const all = sliders(container);
    // Every combination of the ends and the middle of the sliders.
    for (let mask = 0; mask < 3 ** all.length; mask++) {
      all.forEach((s, i) => {
        const at = Math.floor(mask / 3 ** i) % 3;
        const value = at === 0 ? s.min : at === 1 ? s.max : String((Number(s.min) + Number(s.max)) / 2);
        fireEvent.change(s, { target: { value } });
      });
      look();
    }
    expect([...found]).toEqual([]);
  });
});

describe("what the readouts say", () => {
  const laptop = VIEWS[2];

  it("FIG.03a: 0.39 fringe for the stone of 1887, 0.04 for the arms of 1881", () => {
    const { container } = mount(InterferometerApparatusScene, laptop);
    for (const s of ["+0.197", "0.39", "< 0.02"]) expect(read(container)).toContain(s);
    press(container, "1881 · 1.2 m");
    expect(read(container)).toContain("0.04");
  });

  it("FIG.03b: half of c, the Earth's speed, and the shortened arm", () => {
    const { container } = mount(InterferometerArmsScene, laptop);
    for (const s of ["2.667 s", "2.309 s", "0.357 s"]) expect(read(container)).toContain(s);
    press(container, "Earth's speed");
    for (const s of ["2.00000002 s", "2.00000001 s", "0.20"]) expect(read(container)).toContain(s);
    slide(container, 1, 0.6);
    press(container, "Shorten the arm");
    expect(read(container).match(/2\.500 s/g)).toHaveLength(2);
  });

  it("FIG.03c: the fitted waves of 1887", () => {
    const { container } = mount(FringePredictionVsDataScene, laptop);
    for (const s of ["0.395", "0.023", "0.013"]) expect(read(container)).toContain(s);
    slide(container, 0, 5);
    expect(read(container)).toContain("0.011");
  });

  it("FIG.03d: the worst case doubles the wind in January", () => {
    const { container } = mount(AetherWindAttemptScene, laptop);
    for (const s of ["29.8 km/s", "0.39", "< 0.02"]) expect(read(container)).toContain(s);
  });
});
