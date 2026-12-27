// Layout tests for the figures of thermodynamics/internal-energy-and-the-first-law (FIG.06).
// Each scene is mounted at phone and desktop widths, inline and in full view,
// and drawn against a recording canvas. Every label must lie inside the canvas
// and no two labels may overlap, at the default settings and at both ends of
// every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { TwoRoutesSameEnergyScene } from "@/components/physics/internal-energy-and-the-first-law/two-routes-same-energy-scene";
import { FirstLawAccountingScene } from "@/components/physics/internal-energy-and-the-first-law/first-law-accounting-scene";
import { ThreeDiscoveriesTimelineScene } from "@/components/physics/internal-energy-and-the-first-law/three-discoveries-timeline-scene";
import { ENERGY_PUBLICATIONS } from "@/lib/physics/thermodynamics/first-law-figures";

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


/** The n-th slider to a value. */
function setOne(container: HTMLElement, index: number, value: number) {
  const input = container.querySelectorAll<HTMLInputElement>('input[type="range"]')[index];
  if (Number(input.value) === value) return;
  labels = [];
  act(() => {
    fireEvent.change(input, { target: { value: String(value) } });
  });
}

describe.each(VIEWS)("$name", (view) => {
  it("two routes: labels fit for every share and rise", () => {
    const { container } = mount(TwoRoutesSameEnergyScene, view);
    for (let rise = 40; rise <= 100; rise += 20) {
      for (let share = 0; share <= 150; share += 10) {
        setOne(container, 0, share);
        setOne(container, 1, rise);
        checkLayout(lastDraw(container), `${share} % stirred, ${rise} K`);
      }
    }
  });

  it("account: labels fit for every process and at both ends", () => {
    const { container } = mount(FirstLawAccountingScene, view);
    const words = scenes.firstLawAccounting;
    checkLayout(lastDraw(container), "default");
    for (const name of [words.heating, words.stirring, words.expansion, words.cycle, words.heating]) {
      click(container, name);
      checkLayout(lastDraw(container), name);
      setSliders(container, "min");
      checkLayout(lastDraw(container), `${name}, min`);
      setSliders(container, "max");
      checkLayout(lastDraw(container), `${name}, max`);
    }
  });

  it("a full cycle keeps heat and work equal", () => {
    const { container } = mount(FirstLawAccountingScene, view);
    click(container, scenes.firstLawAccounting.cycle);
    setOne(container, 0, -350);
    expect(container.querySelectorAll<HTMLInputElement>('input[type="range"]')[1].value).toBe("-350");
    setOne(container, 1, 900);
    expect(container.querySelectorAll<HTMLInputElement>('input[type="range"]')[0].value).toBe("900");
  });

  it("papers: labels fit whichever is chosen", () => {
    const { container } = mount(ThreeDiscoveriesTimelineScene, view);
    ENERGY_PUBLICATIONS.forEach((paper, i) => {
      setOne(container, 0, i);
      checkLayout(lastDraw(container), paper.key);
    });
  });
});
