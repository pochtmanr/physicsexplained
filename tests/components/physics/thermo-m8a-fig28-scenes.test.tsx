// Layout and number tests for the figures of thermodynamics/refrigerators-and-heat-pumps (FIG.28). Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { ReverseCarnotScene } from "@/components/physics/refrigerators-and-heat-pumps/reverse-carnot-scene";
import { VapourCompressionScene } from "@/components/physics/refrigerators-and-heat-pumps/vapour-compression-scene";
import { HeatPumpSeasonScene } from "@/components/physics/refrigerators-and-heat-pumps/heat-pump-season-scene";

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

const R = scenes.reverseCarnot;
const V = scenes.vapourCompression;
const H = scenes.heatPumpSeason;

describe.each(VIEWS)("$name", (view) => {
  it("reversed Carnot: labels fit at every pair of temperatures", () => {
    const { container } = mount(ReverseCarnotScene, view);
    checkLayout(lastDraw(container), "default");
    for (const hot of [280, 298, 330])
      for (const cold of [10, 40, 90, 150, 200, 255, 270, 279]) {
        set(container, R.hot, hot);
        set(container, R.cold, cold);
        checkLayout(lastDraw(container), `${cold} K to ${hot} K`);
        expect(lastDraw(container).length, "both areas are named").toBe(11);
      }
  });

  it("circuit: labels fit for every fluid and both ends of the sliders", () => {
    const { container } = mount(VapourCompressionScene, view);
    for (const fluid of Object.values(V.fluids)) {
      click(container, fluid);
      for (const cold of [-40, -20])
        for (const hot of [30, 55]) {
          set(container, V.cold, cold);
          set(container, V.hot, hot);
          checkLayout(lastDraw(container), `${fluid}, ${cold} to ${hot}`);
        }
    }
  });

  it("season: labels fit for both sources at every setting", () => {
    const { container } = mount(HeatPumpSeasonScene, view);
    for (const source of [H.air, H.ground]) {
      click(container, source);
      for (const water of [30, 35, 45, 55, 60])
        for (const outdoor of [-10, 0, 15]) {
          set(container, H.water, water);
          set(container, H.outdoor, outdoor);
          checkLayout(lastDraw(container), `${source}, ${water}, ${outdoor}`);
          expect(lastDraw(container).filter((b) => [H.limitName, H.realName, H.heaterName].includes(b.text))).toHaveLength(3);
        }
    }
  });
});

describe("the numbers the guides promise", () => {
  const read = (c: HTMLElement) => c.querySelector("dl")!.textContent ?? "";
  const desk = VIEWS[3];

  it("FIG.28a", () => {
    const { container } = mount(ReverseCarnotScene, desk);
    for (const x of ["1000 J", "169 J", "1169 J", "5.9 / 6.9"]) expect(read(container)).toContain(x);
    set(container, R.share, 20);
    expect(read(container)).toContain("1.2 / 2.2");
    set(container, R.share, 100);
    expect(read(container).match(/5\.9 \/ 6\.9/g)).toHaveLength(2);
    set(container, R.cold, 273);
    set(container, R.hot, 293);
    expect(read(container)).toContain("/ 14.7");
    set(container, R.hot, 298);
    set(container, R.cold, 90);
    expect(read(container)).toContain("0.43 / 1.4");
    set(container, R.cold, 10);
    expect(read(container)).toContain("0.03 / 1.0");
  });

  it("FIG.28b", () => {
    const { container } = mount(VapourCompressionScene, desk);
    for (const x of ["225 kJ/kg", "117 kJ/kg", "1.92", "32 %", "0.58 bar / 5.31 bar", "< 1", V.hazards.isobutane]) expect(read(container)).toContain(x);
    set(container, V.cold, -20);
    set(container, V.hot, 30);
    expect(read(container)).toContain("2.82");
    set(container, V.cold, -25);
    set(container, V.hot, 40);
    click(container, V.fluids.ammonia);
    for (const x of ["1040 kJ/kg", "209 °C", "15.5 bar", "2.03"]) expect(read(container)).toContain(x);
    click(container, V.fluids.r12);
    expect(read(container)).toContain("12,500");
    for (const f of Object.values(V.fluids)) {
      click(container, f);
      const cop = Number(new RegExp(`${V.cop}([\\d.]+)`).exec(read(container))![1].slice(0, 4));
      expect(cop, f).toBeGreaterThanOrEqual(1.86);
      expect(cop, f).toBeLessThanOrEqual(2.03);
    }
  });

  it("FIG.28c", () => {
    const { container } = mount(HeatPumpSeasonScene, desk);
    for (const x of ["3.54", "8.8", "2.8 kWh", "3.69"]) expect(read(container)).toContain(x);
    set(container, H.outdoor, -10);
    expect(read(container)).toContain("3.04");
    set(container, H.water, 55);
    expect(read(container)).toContain("2.74");
    set(container, H.water, 35);
    click(container, H.ground);
    expect(read(container)).toContain("5.07");
  });
});
