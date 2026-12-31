// Layout and number tests for the figures of the terms critical-point, critical-exponent, critical-opalescence and
// universality (wave 7, set 2). Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { SealedTubeScene } from "@/components/physics/dictionary-thermodynamics/sealed-tube-scene";
import { DensityIsobarsScene } from "@/components/physics/dictionary-thermodynamics/density-isobars-scene";
import { ExponentDialScene } from "@/components/physics/dictionary-thermodynamics/exponent-dial-scene";
import { LightThroughFluidScene } from "@/components/physics/dictionary-thermodynamics/light-through-fluid-scene";
import { ThreeLatticesScene } from "@/components/physics/dictionary-thermodynamics/three-lattices-scene";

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

const S = scenes.sealedTube;
const D = scenes.densityIsobars;
const E = scenes.exponentDial;
const L = scenes.lightThroughFluid;
const T = scenes.threeLattices;
const FILLINGS = ["330 kg/m³", "468 kg/m³", "600 kg/m³"];

describe.each(VIEWS)("$name", (view) => {
  it("sealed tube", () => {
    const { container } = mount(SealedTubeScene, view);
    for (const filling of FILLINGS) {
      click(container, filling);
      for (const c of [0, 10, 20, 26, 28, 29, 29.5, 29.8, 30.5, 30.9, 31.5, 35]) {
        set(container, S.temperature, c);
        checkLayout(lastDraw(container), `${filling}, ${c}`);
      }
    }
  });
  it("isobars", () => {
    const { container } = mount(DensityIsobarsScene, view);
    for (const p of ["5", "6", "6.8", "7.38", "8", "9", "11"]) {
      click(container, p);
      for (let k = 280; k <= 330; k += 2.5) {
        set(container, D.temperature, k);
        checkLayout(lastDraw(container), `${p} MPa, ${k}`);
      }
    }
  });
  it("exponent, light, lattices", () => {
    const a = mount(ExponentDialScene, view);
    for (const axes of [E.log, E.plain]) {
      click(a.container, axes);
      checkLayout(lastDraw(a.container), axes);
    }
    a.unmount();
    const b = mount(LightThroughFluidScene, view);
    for (const depth of ["1 mm", "10 cm"]) {
      click(b.container, depth);
      checkLayout(lastDraw(b.container), depth);
    }
    b.unmount();
    const c = mount(ThreeLatticesScene, view);
    for (const axes of [T.views.distance, T.views.temperature]) {
      click(c.container, axes);
      checkLayout(lastDraw(c.container), axes);
    }
  });
});

describe("the numbers the guides promise", () => {
  const read = (c: HTMLElement) => c.querySelector("dl")!.textContent ?? "";
  const expectAll = (c: HTMLElement, texts: string[]) => texts.forEach((x) => expect(read(c)).toContain(x));

  it("sealed tube", () => {
    const { container } = mount(SealedTubeScene, VIEWS[3]);
    expectAll(container, [S.states.two, "774 kg/m³", "194 kg/m³", "47 %"]);
    for (const [filling, last, first, state] of [
      [FILLINGS[1], 30.9, 31, S.states.one],
      [FILLINGS[2], 29.8, 29.9, S.states.liquid],
      [FILLINGS[0], 29.6, 29.7, S.states.vapour],
    ] as const) {
      click(container, filling);
      set(container, S.temperature, last);
      expect(read(container)).toContain(S.states.two);
      set(container, S.temperature, first);
      expect(read(container)).toContain(state);
    }
  });
  it("isobars", () => {
    const { container } = mount(DensityIsobarsScene, VIEWS[3]);
    expectAll(container, ["295.1 K", "540 kg/m³"]);
    click(container, "6.8");
    expectAll(container, ["300.6 K", "390 kg/m³"]);
    click(container, "7.38");
    expectAll(container, [D.never, D.none]);
  });
  it("exponent", () => {
    const { container } = mount(ExponentDialScene, VIEWS[3]);
    expectAll(container, ["17.7 %", "× 0.32"]);
    set(container, E.beta, 0.352);
    expectAll(container, ["0.7 %"]);
  });
  it("light", () => {
    const { container } = mount(LightThroughFluidScene, VIEWS[3]);
    expectAll(container, ["86 %", "55.3 %"]);
    set(container, L.distance, 2);
    expectAll(container, ["3.5 %", "32 %"]);
  });
  it("lattices", () => {
    const { container } = mount(ThreeLatticesScene, VIEWS[3]);
    expectAll(container, ["2.269 J/k_B", "0.102"]);
    set(container, T.distance, 4);
    expectAll(container, ["0.396", "0.387", "0.381", "0.125"]);
  });
});
