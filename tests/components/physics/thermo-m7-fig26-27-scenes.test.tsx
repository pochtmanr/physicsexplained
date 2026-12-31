// Layout tests for the figures of thermodynamics/critical-phenomena-and-universality (FIG.26) and thermodynamics/the-ising-model (FIG.27). Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { CriticalOpalescenceScene } from "@/components/physics/critical-phenomena-and-universality/critical-opalescence-scene";
import { CriticalExponentScene } from "@/components/physics/critical-phenomena-and-universality/critical-exponent-scene";
import { LandauFreeEnergyScene } from "@/components/physics/critical-phenomena-and-universality/landau-free-energy-scene";
import { RgFlowScene } from "@/components/physics/critical-phenomena-and-universality/rg-flow-scene";
import { Ising1dScene } from "@/components/physics/the-ising-model/ising-1d-scene";
import { PeierlsWallScene } from "@/components/physics/the-ising-model/peierls-wall-scene";
import { Ising2dScene } from "@/components/physics/the-ising-model/ising-2d-scene";
import { IsingPhaseScene } from "@/components/physics/the-ising-model/ising-phase-scene";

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

const C = scenes.criticalOpalescence;
const E = scenes.criticalExponent;
const L = scenes.landauFreeEnergy;
const R = scenes.rgFlow;
const P = scenes.peierlsWall;

/** Set a slider to several values and check the labels each time. */
function sweep(container: HTMLElement, name: string, values: readonly number[], where = "") {
  for (const v of values) {
    set(container, name, v);
    checkLayout(lastDraw(container), `${where} ${name} = ${v}`);
  }
}
const range = (from: number, to: number, n: number) => Array.from({ length: n + 1 }, (_, i) => Number((from + ((to - from) * i) / n).toFixed(3)));

describe.each(VIEWS)("$name", (view) => {
  it("FIG.26a: labels fit from 10 K to 1 mK, above and below", () => {
    const { container } = mount(CriticalOpalescenceScene, view);
    checkLayout(lastDraw(container), "default");
    for (const side of [C.below, C.above]) {
      click(container, side);
      sweep(container, C.distance, range(-1, 3, 8), side);
    }
  });

  it("FIG.26b: labels fit on both pairs of axes", () => {
    const { container } = mount(CriticalExponentScene, view);
    checkLayout(lastDraw(container), "own");
    click(container, E.reduced);
    checkLayout(lastDraw(container), "reduced");
  });

  it("FIG.26c: labels fit at every temperature", () => {
    const { container } = mount(LandauFreeEnergyScene, view);
    sweep(container, L.temperature, range(-1, 1, 10));
  });

  it("FIG.26d: labels fit at every start", () => {
    const { container } = mount(RgFlowScene, view);
    checkLayout(lastDraw(container), "default");
    sweep(container, R.offset, [-0.02, 0, 0.02]);
  });

  it("FIG.27a: labels fit at every temperature", () => {
    const { container } = mount(Ising1dScene, view);
    checkLayout(lastDraw(container), "default");
    sweep(container, scenes.ising1d.temperature, [...range(0.4, 2.2, 18), 2.24, 2.26, 2.3, 4]);
  });

  it("FIG.27b: labels fit at every temperature", () => {
    const { container } = mount(PeierlsWallScene, view);
    checkLayout(lastDraw(container), "default");
    for (const places of [1, 6]) {
      set(container, P.places, places);
      sweep(container, P.temperature, range(0.3, 3.5, 32), `N = 10^${places},`);
    }
    sweep(container, P.steps, [4, 40]);
  });

  it("FIG.27c: labels fit at every temperature", () => {
    const { container } = mount(Ising2dScene, view);
    checkLayout(lastDraw(container), "default");
    sweep(container, scenes.ising2d.temperature, [0.6, 1.5, 2, 2.2, 2.25, 2.265, 2.3, 4.5]);
  });

  it("FIG.27d: labels fit for every size", () => {
    const { container } = mount(IsingPhaseScene, view);
    checkLayout(lastDraw(container), "default");
    for (const side of [16, 64, 32]) {
      click(container, `${side} × ${side}`);
      checkLayout(lastDraw(container), `side ${side}`);
    }
  });
});
