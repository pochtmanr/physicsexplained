// The figures of "Maxwell and the speed of light": every canvas label stays
// inside the drawing and clear of the others, on a phone, on a laptop and in
// full view, at both ends of every slider; and the readouts give the numbers
// the article quotes.
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { CFromMuEpsilonScene } from "@/components/physics/maxwell-and-the-speed-of-light/c-from-mu-epsilon-scene";
import { FizeauWheelScene } from "@/components/physics/maxwell-and-the-speed-of-light/fizeau-wheel-scene";
import { FoucaultRotatingMirrorScene } from "@/components/physics/maxwell-and-the-speed-of-light/foucault-rotating-mirror-scene";
import { HertzSparkGapScene } from "@/components/physics/maxwell-and-the-speed-of-light/hertz-spark-gap-scene";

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
const SCENES = { FizeauWheelScene, FoucaultRotatingMirrorScene, CFromMuEpsilonScene, HertzSparkGapScene };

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
    const all = sliders(container);
    // Every combination of the ends and the middle of the sliders.
    for (let mask = 0; mask < 3 ** all.length; mask++) {
      all.forEach((s, i) => {
        const at = Math.floor(mask / 3 ** i) % 3;
        const value = at === 0 ? s.min : at === 1 ? s.max : String((Number(s.min) + Number(s.max)) / 2);
        fireEvent.change(s, { target: { value } });
      });
      look();
      for (let now = 1000, k = 0; frame && k < 40; k++, now += 100) {
        const cb = frame;
        frame = null;
        act(() => cb(now));
        look();
      }
    }
    expect([...found]).toEqual([]);
  });
});

describe("what the readouts say", () => {
  const laptop = VIEWS[2];

  it("FIG.02a: the eclipse at 12.1 turns, Fizeau's 12.6, and full light at 24.1", () => {
    const { container } = mount(FizeauWheelScene, laptop);
    expect(read(container)).toContain("57.6 µs");
    slide(container, 0, 12.1);
    expect(read(container)).toContain("301 000 km/s");
    slide(container, 0, 12.6);
    for (const s of ["313 000 km/s", "1.04 ×"]) expect(read(container)).toContain(s);
    slide(container, 0, 24.1);
    for (const s of ["100%", "—"]) expect(read(container)).toContain(s);
    slide(container, 0, 36.2);
    expect(read(container)).toContain("300 000 km/s");
  });

  it("FIG.02b: Foucault's settings give 0.70 mm", () => {
    const { container } = mount(FoucaultRotatingMirrorScene, laptop);
    for (const s of ["135 ns", "0.70 mm", "298 000 km/s"]) expect(read(container)).toContain(s);
    slide(container, 0, 0);
    for (const s of ["0.00 mm", "—"]) expect(read(container)).toContain(s);
  });

  it("FIG.02c: only the product of the two constants counts", () => {
    const { container } = mount(CFromMuEpsilonScene, laptop);
    for (const s of ["299 792 km/s", "199 862 km/s", "2.00 m"]) expect(read(container)).toContain(s);
    slide(container, 0, 4);
    expect(read(container)).toContain("149 896 km/s");
    slide(container, 0, 1);
    slide(container, 1, 4);
    expect(read(container)).toContain("149 896 km/s");
  });

  it("FIG.02d: Hertz's wave, and silence at its node", () => {
    const { container } = mount(HertzSparkGapScene, laptop);
    for (const s of ["66.0 cm", "33.0 cm", "300 000 km/s"]) expect(read(container)).toContain(s);
    slide(container, 1, 33);
    expect(read(container)).toContain("0%");
    slide(container, 0, 200);
    expect(read(container)).toContain("74.9 cm");
  });
});
