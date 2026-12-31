// Layout and number tests for the dictionary figures of wave 8b, term set 2. Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { BeamStopScene } from "@/components/physics/dictionary-thermodynamics/beam-stop-scene";
import { CoolingSkyScene } from "@/components/physics/dictionary-thermodynamics/cooling-sky-scene";
import { DishPatternScene } from "@/components/physics/dictionary-thermodynamics/dish-pattern-scene";
import { FlaskClockScene } from "@/components/physics/dictionary-thermodynamics/flask-clock-scene";
import { LastDifferencesScene } from "@/components/physics/dictionary-thermodynamics/last-differences-scene";
import { MolassesCloudScene } from "@/components/physics/dictionary-thermodynamics/molasses-cloud-scene";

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
  { name: "molasses cloud", Scene: MolassesCloudScene, buttons: [], slider: scenes.molassesCloud.tuning, values: [-2, -1, -0.5, 0, 0.5, 1] },
  { name: "beam stop", Scene: BeamStopScene, buttons: Object.values(scenes.beamStop.atoms), slider: scenes.beamStop.speed, values: [100, 250, 400] },
  { name: "last differences", Scene: LastDifferencesScene, buttons: Object.values(scenes.lastDifferences.patterns), slider: scenes.lastDifferences.hot, values: [350, 600, 900] },
  { name: "cooling sky", Scene: CoolingSkyScene, buttons: Object.values({ a: scenes.coolingSky.constant, b: scenes.coolingSky.noDark }), slider: scenes.coolingSky.time, values: [0, 200, 1000, 1200, 1300, 1600, 2000] },
  { name: "dish pattern", Scene: DishPatternScene, buttons: [], slider: scenes.dishPattern.supply, values: [5, 8, 10] },
  { name: "flask clock", Scene: FlaskClockScene, buttons: [], slider: scenes.flaskClock.supply, values: [1, 2.6, 3.4] },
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

  it("beam stop", () => {
    const { container } = mount(BeamStopScene, VIEWS[3]);
    has(container, ["80 cm", "5.35 ms", "51,000", "5,700 g", "279 m/s"]);
    set(container, scenes.beamStop.intensity, 5);
    has(container, ["48 cm", "51,000"]);
    set(container, scenes.beamStop.intensity, 1);
    click(container, scenes.beamStop.atoms.Na);
    has(container, ["10 cm"]);
    click(container, scenes.beamStop.atoms.Cs);
    has(container, ["1.55 m"]);
  });
  it("last differences", () => {
    const { container } = mount(LastDifferencesScene, VIEWS[3]);
    has(container, ["154.4 kJ", "0 J/K", "300–600 K"]);
    click(container, scenes.lastDifferences.patterns.alternate);
    has(container, ["154.4 kJ"]);
  });
  it("cooling sky", () => {
    const { container } = mount(CoolingSkyScene, VIEWS[3]);
    has(container, ["2.2 × 10⁻³⁰ K"]);
    set(container, scenes.coolingSky.time, 100);
    has(container, ["8.5 × 10⁻³ K"]);
    set(container, scenes.coolingSky.time, 1000);
    click(container, scenes.coolingSky.noDark);
    has(container, ["0.12 K", scenes.coolingSky.none]);
  });
  it("dish and flask", () => {
    const dish = mount(DishPatternScene, VIEWS[3]).container;
    has(dish, ["6.71", "5.0"]);
    cleanup();
    const flask = mount(FlaskClockScene, VIEWS[3]).container;
    has(flask, ["2.00", scenes.flaskClock.states.swings]);
    set(flask, scenes.flaskClock.supply, 1.5);
    has(flask, [scenes.flaskClock.states.settles]);
  });
});
