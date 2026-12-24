import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";
import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { Einstein1905PaperScene } from "@/components/physics/einsteins-two-postulates/einstein-1905-paper-scene";
import { PostulateComparisonScene } from "@/components/physics/einsteins-two-postulates/postulate-comparison-scene";
import { LightClockScene } from "@/components/physics/einsteins-two-postulates/light-clock-scene";
import { PostulatesToGammaScene } from "@/components/physics/einsteins-two-postulates/postulates-to-gamma-scene";
import { GAMMA_CASES } from "@/lib/physics/relativity/lorentz-factor";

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
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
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

  it("PostulateComparisonScene", () => {
    show(PostulateComparisonScene, full);
    for (const mover of ["The observer moves", "The source moves"]) {
      press(mover);
      for (const v of [-0.99, 0, 0.99]) {
        slide("Speed as a fraction of the speed of light", v);
        clean(`${mover} ${v}`);
      }
    }
  });
  it("LightClockScene", () => {
    show(LightClockScene, full);
    for (const frame of ["Platform's frame", "Train's frame"]) {
      press(frame);
      for (const v of [0, 0.3, 0.6, 0.9]) {
        slide("Speed of the train as a fraction of the speed of light", v);
        for (const time of [0, 1, 2, 5]) {
          fireEvent.change(document.querySelectorAll("input[type=range]")[0], { target: { value: String(time) } });
          clean(`${frame} ${v} ${time}`);
        }
      }
    }
  });
  it("PostulatesToGammaScene", () => {
    show(PostulatesToGammaScene, full);
    for (const view of ["γ − 1, powers of ten", "γ, plain scale"]) {
      press(view);
      for (const c of GAMMA_CASES) {
        press(scenes.postulatesToGamma.case[c.id]);
        clean(`${view} ${c.id}`);
      }
      for (const v of [-6.5, 0, 0.99, 4]) {
        slide("Speed", v);
        clean(`${view} ${v}`);
      }
    }
  });
  it("Einstein1905PaperScene", () => {
    show(Einstein1905PaperScene, full);
    for (const b of screen.getAllByRole("button")) {
      act(() => b.click());
      clean(b.textContent!);
    }
  });
});

describe("what the figures say", () => {
  afterEach(() => expect(missing).toEqual([]));

  it("each older theory loses one postulate", () => {
    show(PostulateComparisonScene);
    expect(text()).toContain("aether0.40 cemission theory0.40 cEinstein1.00 c");
    press("The source moves");
    expect(text()).toContain("aether1.00 cemission theory1.60 cEinstein1.00 cmeasured, 19640.9999 c");
  });

  it("the clock that moves is behind, whichever it is", () => {
    show(LightClockScene);
    const end = () => fireEvent.change(document.querySelectorAll("input[type=range]")[0], { target: { value: "2.5" } });
    end();
    expect(text()).toContain("platform clock2.50 nstrain clock2.00 nslight path per tick0.75 mγ1.250");
    press("Train's frame");
    expect(text()).toContain("platform clock2.00 nstrain clock2.50 ns");
  });

  it("gives the published losses", () => {
    show(PostulatesToGammaScene);
    expect(text()).toContain("lost per day7.21 µs");
    press("airliner");
    expect(text()).toContain("lost per day30.2 ns");
    press("LHC proton");
    expect(text()).toContain("c − 2.85 m/s");
    expect(text()).toContain("it records per day11.9 s");
    press("electron microscope");
    expect(text()).toContain("γ − 10.0587v²/2c²0.0539");
  });
});
