// Layout tests for the figures of thermodynamics/the-third-law (FIG.30). Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { ThirdLawEntropyScene } from "@/components/physics/the-third-law/third-law-entropy-scene";
import { UnattainabilityScene } from "@/components/physics/the-third-law/unattainability-scene";
import { IceRulesScene } from "@/components/physics/the-third-law/ice-rules-scene";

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
        if (prop === "createImageData") return (w: number, h: number) => ({ data: new Uint8ClampedArray(4 * w * h) });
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

const E = scenes.thirdLawEntropy;
const U = scenes.unattainability;
const I = scenes.iceRules;
const readouts = (container: HTMLElement) => container.textContent ?? "";

/** Set a slider to several values and check the labels each time. */
function sweep(container: HTMLElement, name: string, values: readonly number[], where = "") {
  for (const v of values) {
    set(container, name, v);
    checkLayout(lastDraw(container), `${where} ${name} = ${v}`);
  }
}
const range = (from: number, to: number, n: number) => Array.from({ length: n + 1 }, (_, i) => Number((from + ((to - from) * i) / n).toFixed(3)));

describe.each(VIEWS)("$name", (view) => {
  it("FIG.30a: labels fit for every pair at every temperature", () => {
    const { container } = mount(ThirdLawEntropyScene, view);
    checkLayout(lastDraw(container), "default");
    for (const pair of [E.silica.name, E.classical.name, E.sulphur.name]) {
      click(container, pair);
      sweep(container, E.temperature, [0, 20, 150, 299, 300], pair);
    }
  });

  it("FIG.30b: labels fit for every salt, field and axis", () => {
    const { container } = mount(UnattainabilityScene, view);
    checkLayout(lastDraw(container), "default");
    for (const button of [U.log, U.imagined, U.linear, U.real]) {
      click(container, button);
      sweep(container, U.field, [0.03, 0.25, 0.1], button);
      sweep(container, U.steps, [1, 6], button);
    }
  });

  it("FIG.30c: labels fit for every sheet", () => {
    const { container } = mount(IceRulesScene, view);
    checkLayout(lastDraw(container), "default");
    sweep(container, I.size, range(0, 6, 6));
    click(container, I.obey);
    checkLayout(lastDraw(container), "obey");
  });
});

describe("the steps of the guides give what they say", () => {
  const view = VIEWS[3];
  it("FIG.30a", () => {
    const { container } = mount(ThirdLawEntropyScene, view);
    for (const [T, value] of [[368, "1.09"], [100, "0.45"], [20, "0.07"]] as const) {
      set(container, E.temperature, T);
      expect(readouts(container)).toContain(`Difference at ${T} K${value}`);
    }
    click(container, E.silica.name);
    set(container, E.temperature, 0);
    expect(readouts(container)).toContain("Difference at 0 K4.59");
    click(container, E.classical.name);
    expect(readouts(container)).toContain("−∞");
  });

  it("FIG.30b", () => {
    const { container } = mount(UnattainabilityScene, view);
    for (const [n, T] of [[1, "38 mK"], [2, "14 mK"], [3, "5.5 mK"]] as const) {
      set(container, U.steps, n);
      expect(readouts(container)).toContain(T);
    }
    expect(readouts(container)).toContain("0.38");
    click(container, U.imagined);
    expect(readouts(container)).toContain("After 2 steps0 K");
  });

  it("FIG.30c: a tapped bond breaks two molecules", () => {
    const { container } = mount(IceRulesScene, view);
    click(container, I.obey);
    expect(readouts(container)).toContain("16 of 16");
    const canvas = container.querySelector("canvas")!;
    const cell = Math.min((parseFloat(canvas.style.width) / 2 - 16) / 4, (parseFloat(canvas.style.height) - 16) / 4);
    const x = parseFloat(canvas.style.width) / 4 - 1.5 * cell + cell * 0.4;
    const y = parseFloat(canvas.style.height) / 2 - 1.5 * cell;
    act(() => {
      fireEvent.click(canvas, { clientX: x, clientY: y });
    });
    expect(readouts(container)).toContain("14 of 16");
  });
});
