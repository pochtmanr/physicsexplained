// Layout and number tests for the dictionary figures of wave 8a, term set 3. Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { CryogenBoilOffScene } from "@/components/physics/dictionary-thermodynamics/cryogen-boil-off-scene";
import { DilutionLoopScene } from "@/components/physics/dictionary-thermodynamics/dilution-loop-scene";
import { EntropyAreaScene } from "@/components/physics/dictionary-thermodynamics/entropy-area-scene";
import { HeliumMixtureScene } from "@/components/physics/dictionary-thermodynamics/helium-mixture-scene";
import { NernstTangentScene } from "@/components/physics/dictionary-thermodynamics/nernst-tangent-scene";

interface Box {
  text: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

let labels: Box[] = [];
let canvasSize = { width: 0, height: 0 };
let containerWidth = 600;

/** Width of monospace text: 0.6 em per character, as in the scene font. */
const fontPx = (font: string) => parseFloat(/([\d.]+)px/.exec(font)?.[1] ?? "11");

beforeAll(() => {
  class ROShim {
    constructor(private cb: ResizeObserverCallback) {}
    observe() {
      this.cb(
        [{ contentRect: { width: containerWidth }, borderBoxSize: [{ blockSize: 0 }] } as unknown as ResizeObserverEntry],
        this as unknown as ResizeObserver,
      );
    }
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { ResizeObserver: typeof ROShim }).ResizeObserver = ROShim;
  if (typeof globalThis.IntersectionObserver === "undefined") {
    class IOShim {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    (globalThis as unknown as { IntersectionObserver: typeof IOShim }).IntersectionObserver = IOShim;
  }

  if (typeof window.matchMedia !== "function") {
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
    })) as unknown as typeof window.matchMedia;
  }

  const state = { font: "11px monospace" };
  const ctx = new Proxy(
    {},
    {
      get: (_t, prop) => {
        if (prop === "font") return state.font;
        if (prop === "measureText")
          return (text: string) => {
            const px = fontPx(state.font);
            return { width: text.length * px * 0.6, actualBoundingBoxAscent: px * 0.75, actualBoundingBoxDescent: px * 0.2 };
          };
        if (prop === "fillText")
          return (text: string, x: number, y: number) => {
            const px = fontPx(state.font);
            labels.push({ text, x, y: y - px * 0.475, w: text.length * px * 0.6, h: px * 0.95 });
          };
        if (prop === "createLinearGradient" || prop === "createRadialGradient") return () => ({ addColorStop() {} });
        // `syncCanvas` sets the transform at the start of every draw: begin a new record.
        if (prop === "setTransform")
          return () => {
            labels = [];
          };
        return () => {};
      },
      set: (_t, prop, value) => {
        if (prop === "font") state.font = String(value);
        return true;
      },
    },
  ) as unknown as CanvasRenderingContext2D;
  HTMLCanvasElement.prototype.getContext = (() => ctx) as never;
  globalThis.requestAnimationFrame = (() => 1) as typeof requestAnimationFrame;
  globalThis.cancelAnimationFrame = (() => {}) as typeof cancelAnimationFrame;
});

afterEach(() => cleanup());

const VIEWS = [
  { name: "inline, 280 px phone", width: 248 },
  { name: "inline, 320 px phone", width: 288 },
  { name: "inline, 390 px phone", width: 358 },
  { name: "inline, 1280 px desktop", width: 720 },
  { name: "full view, 390 × 844", width: 366, available: 480, scale: 1 },
  { name: "full view, 844 × 390", width: 800, available: 300, scale: 1 },
  { name: "full view, 1280 × 800", width: 810, available: 500, scale: 1 },
  { name: "full view, 1920 × 1080", width: 1380, available: 760, scale: 1.24 },
  { name: "full view, 2560 × 1440", width: 1900, available: 1050, scale: 1.5 },
] as const;

function mount(Scene: ComponentType, view: (typeof VIEWS)[number]) {
  containerWidth = view.width;
  const inner = (
    <NextIntlClientProvider
      locale="en"
      messages={{ scenes }}
      onError={(e) => {
        throw e;
      }}
    >
      <Scene />
    </NextIntlClientProvider>
  );
  const ui =
    "available" in view ? (
      <SceneViewContext.Provider value={{ expanded: true, availableHeight: view.available, scale: view.scale }}>
        {inner}
      </SceneViewContext.Provider>
    ) : (
      inner
    );
  labels = [];
  const utils = render(ui);
  return utils;
}

/** Labels of the last complete draw: the scene redraws after every render. */
function lastDraw(container: HTMLElement): Box[] {
  const canvas = container.querySelector("canvas")!;
  canvasSize = { width: parseFloat(canvas.style.width), height: parseFloat(canvas.style.height) };
  return labels;
}

function checkLayout(boxes: Box[], where: string) {
  expect(boxes.length, where).toBeGreaterThan(0);
  for (const b of boxes) {
    expect(b.x, `${where}: "${b.text}" off the start edge`).toBeGreaterThanOrEqual(0);
    expect(b.y, `${where}: "${b.text}" off the top`).toBeGreaterThanOrEqual(0);
    expect(b.x + b.w, `${where}: "${b.text}" off the end edge`).toBeLessThanOrEqual(canvasSize.width + 0.5);
    expect(b.y + b.h, `${where}: "${b.text}" off the bottom`).toBeLessThanOrEqual(canvasSize.height + 0.5);
  }
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i];
      const b = boxes[j];
      const apart = a.x + a.w <= b.x + 0.5 || b.x + b.w <= a.x + 0.5 || a.y + a.h <= b.y + 0.5 || b.y + b.h <= a.y + 0.5;
      expect(apart, `${where}: "${a.text}" overlaps "${b.text}"`).toBe(true);
    }
  }
}

/** Set every range input to one end, redraw, and return the labels. */
function setSliders(container: HTMLElement, end: "min" | "max", skip: (input: HTMLInputElement) => boolean = () => false) {
  for (const input of Array.from(container.querySelectorAll<HTMLInputElement>('input[type="range"]'))) {
    if (skip(input)) continue;
    // An input already at this end causes no redraw: keep the last record.
    if (input.value === input.getAttribute(end)) continue;
    labels = [];
    act(() => {
      fireEvent.change(input, { target: { value: input.getAttribute(end) } });
    });
  }
}

function click(container: HTMLElement, text: string) {
  const button = Array.from(container.querySelectorAll("button")).find((b) => b.textContent === text);
  expect(button, text).toBeDefined();
  labels = [];
  act(() => {
    fireEvent.click(button!);
  });
}



function set(container: HTMLElement, name: string, value: number) {
  const input = Array.from(container.querySelectorAll<HTMLInputElement>('input[type="range"]')).find(
    (i) => i.getAttribute("aria-label") === name || i.closest("div.figure-link")?.querySelector("label")?.textContent === name,
  )!;
  if (Number(input.value) === value) return;
  labels = [];
  act(() => {
    fireEvent.change(input, { target: { value: String(value) } });
  });
}

const CASES: { name: string; Scene: ComponentType; buttons: string[]; slider?: string; values?: number[] }[] = [
  { name: "cryogen boil-off", Scene: CryogenBoilOffScene, buttons: Object.values(scenes.cryogenBoilOff.names), slider: scenes.cryogenBoilOff.leak, values: [0, 3, 6] },
  { name: "dilution loop", Scene: DilutionLoopScene, buttons: [], slider: scenes.dilutionLoop.temperature, values: [5, 50, 150] },
  { name: "helium mixture", Scene: HeliumMixtureScene, buttons: [], slider: scenes.heliumMixture.temperature, values: [0, 0.15, 0.3, 0.5, 0.85, 1.1, 1.8, 2.3] },
  { name: "entropy area", Scene: EntropyAreaScene, buttons: Object.values(scenes.entropyArea.solids), slider: scenes.entropyArea.temperature, values: [5, 100, 150, 300] },
  { name: "Nernst tangent", Scene: NernstTangentScene, buttons: [], slider: scenes.nernstTangent.left, values: [-30, -10, 5, 10, 30, 60] },
];

describe.each(VIEWS)("$name", (view) => {
  it.each(CASES)("$name: labels fit", ({ Scene, buttons, slider, values }) => {
    const { container } = mount(Scene, view);
    checkLayout(lastDraw(container), "default");
    for (const button of buttons.length ? buttons : [""]) {
      if (button) {
        click(container, button);
        if (labels.length) checkLayout(lastDraw(container), button);
      }
      for (const v of values ?? []) {
        set(container, slider!, v);
        checkLayout(lastDraw(container), `${button} ${v}`);
      }
    }
    for (const end of ["min", "max"] as const) {
      setSliders(container, end);
      checkLayout(lastDraw(container), end);
    }
  });
});

describe("the numbers the guides promise", () => {
  const read = (c: HTMLElement) => c.querySelector("dl")!.textContent ?? "";
  const has = (c: HTMLElement, words: string[]) => words.forEach((w) => expect(read(c)).toContain(w));

  it("cryogen boil-off", () => {
    const { container } = mount(CryogenBoilOffScene, VIEWS[3]);
    has(container, ["1.4 L/h", "71 hours", "70 W"]);
    click(container, "nitrogen");
    has(container, ["0.0224 L/h", "186 days", "692 L", "2.88 W"]);
  });
  it("dilution loop", () => {
    const { container } = mount(DilutionLoopScene, VIEWS[3]);
    has(container, ["420 µW", "0.84 J/mol", "0.67 L/min"]);
    set(container, scenes.dilutionLoop.temperature, 10);
    has(container, ["4.2 µW"]);
    set(container, scenes.dilutionLoop.flow, 1000);
    has(container, ["8.4 µW"]);
  });
  it("helium mixture", () => {
    const { container } = mount(HeliumMixtureScene, VIEWS[3]);
    has(container, ["90.8%", "22.4%", "11.1%"]);
    set(container, scenes.heliumMixture.temperature, 0.6);
    has(container, [scenes.heliumMixture.states.layers]);
    set(container, scenes.heliumMixture.temperature, 0.65);
    has(container, [scenes.heliumMixture.states.superfluid]);
    set(container, scenes.heliumMixture.temperature, 0);
    has(container, ["100%", "6.6%"]);
    set(container, scenes.heliumMixture.share, 5);
    has(container, [scenes.heliumMixture.states.superfluid]);
  });
  it("entropy area", () => {
    const { container } = mount(EntropyAreaScene, VIEWS[3]);
    has(container, ["33.3", "5.05 kJ/mol"]);
    set(container, scenes.entropyArea.temperature, 100);
    has(container, ["10.03", "0.67 kJ/mol"]);
    set(container, scenes.entropyArea.temperature, 300);
    click(container, "quartz");
    has(container, ["41.7"]);
  });
  it("Nernst tangent", () => {
    const { container } = mount(NernstTangentScene, VIEWS[3]);
    has(container, ["369.5 K", "368.4 K", "349 J/mol", "72 J/mol"]);
    set(container, scenes.nernstTangent.left, 30);
    has(container, ["284.8 K"]);
    set(container, scenes.nernstTangent.left, -30);
    has(container, ["479.3 K"]);
  });
});
