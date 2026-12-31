// Layout and number tests for the dictionary figures of wave 8a, term set 1. Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { FreezerThermostatScene } from "@/components/physics/dictionary-thermodynamics/freezer-thermostat-scene";
import { HeatingEmissionsScene } from "@/components/physics/dictionary-thermodynamics/heating-emissions-scene";
import { RatingAgainstLiftScene } from "@/components/physics/dictionary-thermodynamics/rating-against-lift-scene";
import { CarnotBothWaysScene } from "@/components/physics/dictionary-thermodynamics/carnot-both-ways-scene";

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
            if (!text) return;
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

const F = scenes.freezerThermostat;
const E = scenes.heatingEmissions;
const L = scenes.ratingAgainstLift;
const C = scenes.carnotBothWays;

describe.each(VIEWS)("$name", (view) => {
  it("freezer: labels fit at both ends of every slider", () => {
    const { container } = mount(FreezerThermostatScene, view);
    checkLayout(lastDraw(container), "default");
    for (const box of [-24, -18, 5])
      for (const kitchen of [10, 25, 40])
        for (const leak of [0.3, 0.8, 2]) {
          set(container, F.box, box);
          set(container, F.kitchen, kitchen);
          set(container, F.leak, leak);
          checkLayout(lastDraw(container), `${box}, ${kitchen}, ${leak}`);
        }
  });

  it("emissions: labels fit at both ends of every slider", () => {
    const { container } = mount(HeatingEmissionsScene, view);
    for (const grid of [0, 210, 458, 1000])
      for (const rating of [1.5, 3.7, 5])
        for (const eff of [70, 90, 98]) {
          set(container, E.grid, grid);
          set(container, E.rating, rating);
          set(container, E.efficiency, eff);
          checkLayout(lastDraw(container), `${grid}, ${rating}, ${eff}`);
          expect(lastDraw(container).filter((b) => [E.heaterName, E.boilerName, E.pumpName].includes(b.text))).toHaveLength(3);
        }
  });

  it("rating: labels fit for every machine and setting", () => {
    const { container } = mount(RatingAgainstLiftScene, view);
    for (const name of [L.freezer, L.floor, L.radiators, L.cold, L.warm]) {
      click(container, name);
      for (const lift of [5, 43, 100])
        for (const share of [10, 33, 100]) {
          set(container, L.lift, lift);
          set(container, L.share, share);
          checkLayout(lastDraw(container), `${name}, ${lift}, ${share}`);
          expect(lastDraw(container).filter((b) => [L.limitName, L.realName].includes(b.text))).toHaveLength(2);
        }
    }
  });

  it("Carnot both ways: labels fit on every leg", () => {
    const { container } = mount(CarnotBothWaysScene, view);
    for (const way of [C.engine, C.fridge]) {
      click(container, way);
      for (const cold of [220, 255, 285])
        for (const hot of [290, 298, 350]) {
          set(container, C.cold, cold);
          set(container, C.hot, hot);
          for (const time of [1, 4, 7, 10]) {
            const scrub = Array.from(container.querySelectorAll<HTMLInputElement>('input[type="range"]')).find((i) => i.max === "12" || i.max === "1000");
            if (scrub) {
              labels = [];
              act(() => {
                fireEvent.change(scrub, { target: { value: String((time / 12) * Number(scrub.max)) } });
              });
            }
            checkLayout(lastDraw(container), `${way}, ${cold}, ${hot}, ${time}`);
          }
        }
    }
  });
});

describe("the numbers the guides promise", () => {
  const read = (c: HTMLElement) => c.querySelector("dl")!.textContent ?? "";
  const desk = VIEWS[3];
  const has = (c: HTMLElement, ...xs: string[]) => {
    for (const x of xs) expect(read(c)).toContain(x);
  };

  it("freezer", () => {
    const { container } = mount(FreezerThermostatScene, desk);
    has(container, "34 W", "1.92", "40 %", "0.43 kWh", "−20 °C … −16 °C");
    set(container, F.kitchen, 35);
    has(container, "0.61 kWh");
    set(container, F.kitchen, 25);
    set(container, F.leak, 1.6);
    has(container, "0.86 kWh");
    set(container, F.kitchen, 40);
    has(container, "100 %", "−4 °C");
  });

  it("emissions", () => {
    const { container } = mount(HeatingEmissionsScene, desk);
    has(container, "124 g", "201 g", "458 g", "744 g/kWh");
    click(container, E.india);
    has(container, "181 g", "670 g");
    set(container, E.rating, 3);
    has(container, "223 g");
    click(container, E.eu);
    set(container, E.rating, 1.5);
    has(container, "140 g");
  });

  it("rating", () => {
    const { container } = mount(RatingAgainstLiftScene, desk);
    has(container, "1.92", "5.93", "2.92 kWh", "6.6 BTU/Wh");
    set(container, L.lift, 100);
    has(container, "0.64");
    click(container, L.floor);
    has(container, "3.54", "8.80");
    click(container, L.radiators);
    has(container, "2.64", "5.97");
  });

  it("Carnot both ways", () => {
    const { container } = mount(CarnotBothWaysScene, desk);
    has(container, "+1000 J", "−1169 J", "−169 J", "5.93");
    click(container, C.engine);
    has(container, "−1000 J", "+1169 J", "+169 J", "14.4 %");
    click(container, C.fridge);
    set(container, C.hot, 350);
    has(container, "−373 J", "2.68");
  });
});
