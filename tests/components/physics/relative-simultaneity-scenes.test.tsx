import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";
import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { TrainAndPlatformScene } from "@/components/physics/relative-simultaneity/train-and-platform-scene";
import { TwoFrameLightningScene } from "@/components/physics/relative-simultaneity/two-frame-lightning-scene";
import { SpacetimeDiagramScene } from "@/components/physics/relative-simultaneity/spacetime-diagram-scene";
import { SimultaneitySliderScene } from "@/components/physics/relative-simultaneity/simultaneity-slider-scene";

/** A canvas context that keeps the text boxes of the last frame and rejects any number that is not finite. */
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
      if (name === "setTransform") boxes = [];
      if (name === "fillText") {
        const [text, x, y] = args as [string, number, number];
        boxes.push({ text, x, y, w: text.length * size() * 0.6, h: size() * 0.95 });
      }
      for (const a of args.flat()) if (typeof a === "number" && !Number.isFinite(a)) throw new Error(`${name}: ${args}`);
    };
  },
  set(t, name: string, value) {
    t[name] = value;
    return true;
  },
});

const missing: string[] = [];
let containerWidth = 640;
const show = (Scene: ComponentType, full?: { height: number; scale: number }) =>
  render(
    <NextIntlClientProvider locale="en" messages={{ scenes }} onError={(e) => missing.push(e.message)}>
      <SceneViewContext.Provider value={{ expanded: !!full, availableHeight: full?.height ?? null, scale: full?.scale ?? 1 }}>
        <Scene />
      </SceneViewContext.Provider>
    </NextIntlClientProvider>,
  );

beforeEach(() => {
  boxes = [];
  missing.length = 0;
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(private report: (e: unknown[]) => void) {}
      observe() {
        // As a browser reports it: the width of the container, and a height with 200 px of controls under the canvas.
        this.report([{ contentRect: { width: containerWidth }, borderBoxSize: [{ blockSize: containerWidth * 0.6 + 200 }] }]);
      }
      unobserve() {}
      disconnect() {}
    },
  );
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context as never);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const text = () => document.body.textContent ?? "";
const slide = (name: string, value: number) => fireEvent.change(screen.getByRole("slider", { name }), { target: { value: String(value) } });
const scrub = (value: number) =>
  fireEvent.change(document.querySelectorAll("input[type=range]")[0], { target: { value: String(value) } });
/** Pairs of labels of the last frame that touch, except where one was drawn over the other on purpose. */
function collisions(): string[] {
  const canvas = document.querySelector("canvas")!;
  const W = parseFloat(canvas.style.width);
  const H = parseFloat(canvas.style.height);
  const out: string[] = [];
  boxes.forEach((a, i) => {
    if (a.x < 0 || a.x + a.w > W || a.y - a.h / 2 < 0 || a.y + a.h / 2 > H) out.push(`outside: ${a.text}`);
    for (const b of boxes.slice(i + 1)) {
      if (a.x < b.x + b.w && b.x < a.x + a.w && Math.abs(a.y - b.y) < (a.h + b.h) / 2) out.push(`${a.text} / ${b.text}`);
    }
  });
  return out;
}

const SIZES = [
  { name: "320", width: 286 },
  { name: "390", width: 356 },
  { name: "1280", width: 700 },
  { name: "1280 full view", width: 800, full: { height: 620, scale: 1 } },
  { name: "2560 full view", width: 1500, full: { height: 1150, scale: 1.5 } },
];

describe.each(SIZES)("labels at $name", ({ width, full }) => {
  beforeEach(() => {
    containerWidth = width;
  });
  const clean = (what: string) => {
    expect(boxes.length, what).toBeGreaterThan(1);
    expect(collisions(), what).toEqual([]);
  };

  it.each([
    ["TrainAndPlatformScene", TrainAndPlatformScene, "Train's speed", 6.4],
    ["TwoFrameLightningScene", TwoFrameLightningScene, "Relative speed", 7.6],
  ] as const)("%s", (_name, Scene, slider, end) => {
    show(Scene, full);
    for (const v of [0, 0.05, 0.3, 0.6, 0.7]) {
      slide(slider, v);
      for (let i = 0; i <= 6; i++) {
        scrub((end * i) / 6);
        clean(`${v} at ${i}/6`);
      }
    }
  });
  it("SpacetimeDiagramScene", () => {
    show(SpacetimeDiagramScene, full);
    for (const v of [-0.95, -0.6, -0.3, -0.05, 0, 0.05, 0.3, 0.6, 0.95]) {
      slide("Speed of the moving frame, β", v);
      clean(String(v));
    }
  });
  it("SimultaneitySliderScene", () => {
    show(SimultaneitySliderScene, full);
    for (const v of [0, 0.3, 0.8]) {
      slide("Observers' speed", v);
      for (const d of [0, 0.2, 1.2, 2, 3]) {
        slide("Delay of B after A", d);
        clean(`${v} ${d}`);
      }
    }
  });
});

describe("what the figures say", () => {
  afterEach(() => expect(missing).toEqual([]));

  it("the platform's story at 0.6c", () => {
    show(TrainAndPlatformScene);
    expect(text()).toContain("both flashes reach P0.80 µsfront flash reaches T0.50 µsrear flash reaches T2.00 µs");
  });
  it("the front strike is the earlier one in the train", () => {
    show(TwoFrameLightningScene);
    expect(text()).toContain("front strike earlier, on the train's clocks1.20 µs");
    slide("Relative speed", 0);
    expect(text()).toContain("front strike earlier, on the train's clocks0.00 µs");
  });
  it("the event the frame moves towards comes first", () => {
    show(SpacetimeDiagramScene);
    expect(text()).toContain("t′ of A2.62 st′ of B1.75 s");
    slide("Speed of the moving frame, β", 0);
    expect(text()).toContain("t′ of A2.00 st′ of B2.00 s");
  });
  it("the order turns round only for a delay shorter than light's trip", () => {
    show(SimultaneitySliderScene);
    slide("Delay of B after A", 1.2);
    expect(text()).toContain("B − A, towards B0.00 µs");
    expect(text()).toContain("depends on the observer");
    slide("Delay of B after A", 2);
    expect(text()).toContain("the same for everyone");
  });
});
