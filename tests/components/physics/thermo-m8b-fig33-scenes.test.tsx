// Layout and number tests for the figures of thermodynamics/thermodynamics-meets-life (FIG.33). Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { SunEarthEntropyScene } from "@/components/physics/thermodynamics-meets-life/sun-earth-entropy-scene";
import { MetabolicScalingScene } from "@/components/physics/thermodynamics-meets-life/metabolic-scaling-scene";
import { AtpCouplingScene } from "@/components/physics/thermodynamics-meets-life/atp-coupling-scene";
import { BenardCellsScene } from "@/components/physics/thermodynamics-meets-life/benard-cells-scene";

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

const E = scenes.sunEarthEntropy;
const M = scenes.metabolicScaling;
const A = scenes.atpCoupling;
const B = scenes.benardCells;

describe.each(VIEWS)("$name", (view) => {
  it.each([
    ["33a", SunEarthEntropyScene],
    ["33b", MetabolicScalingScene],
    ["33c", AtpCouplingScene],
    ["33d", BenardCellsScene],
  ] as const)("FIG.%s: labels fit at the start and at both ends of every slider", (_name, Scene) => {
    const { container } = mount(Scene, view);
    checkLayout(lastDraw(container), "default");
    for (const end of ["min", "max"] as const) {
      setSliders(container, end);
      checkLayout(lastDraw(container), end);
    }
  });

  it("FIG.33a: every albedo and distance", () => {
    const { container } = mount(SunEarthEntropyScene, view);
    for (const d of [0.4, 0.7, 1, 1.5, 3, 5])
      for (const a of [0, 0.3, 0.6, 0.9]) {
        set(container, E.distance, d);
        set(container, E.albedo, a);
        checkLayout(lastDraw(container), `${d}, ${a}`);
      }
  });

  it("FIG.33b: every exponent", () => {
    const { container } = mount(MetabolicScalingScene, view);
    for (const name of [M.surface, M.kleiber, M.proportional, M.fit]) {
      click(container, name);
      checkLayout(lastDraw(container), name);
    }
  });

  it("FIG.33c: the arrows' values never meet a name", () => {
    const { container } = mount(AtpCouplingScene, view);
    for (const p of [-6, -5.3, -4, -1.8, 0, 3])
      for (const a of [-9, -8.1, -6, -3, 0, 1.1, 3]) {
        set(container, A.productRatio, p);
        set(container, A.atpRatio, a);
        checkLayout(lastDraw(container), `${p}, ${a}`);
      }
  });
});

describe("the numbers the guides promise", () => {
  const read = (c: HTMLElement) => c.querySelector("dl")!.textContent ?? "";
  const desk = VIEWS[3];

  it("FIG.33a", () => {
    const { container } = mount(SunEarthEntropyScene, desk);
    for (const x of ["1.21 × 10¹⁷ W", "255 K", "22.7"]) expect(read(container)).toContain(x);
    set(container, E.albedo, 0.6);
    expect(read(container)).toContain("26.1");
    set(container, E.albedo, 0.3);
    set(container, E.distance, 1.5);
    expect(read(container)).toContain("27.8");
  });

  it("FIG.33b", () => {
    const { container } = mount(MetabolicScalingScene, desk);
    expect(read(container)).toContain("× 1.54");
    set(container, M.mass, -1.7);
    expect(read(container)).toContain("8.9 W/kg");
    set(container, M.mass, 3.55);
    expect(read(container)).toContain("0.26 W/kg");
    for (const [name, spread] of [[M.surface, "× 1.56"], [M.kleiber, "× 1.56"], [M.proportional, "× 2.42"]]) {
      click(container, name);
      expect(read(container)).toContain(spread);
    }
  });

  it("FIG.33c", () => {
    const { container } = mount(AtpCouplingScene, desk);
    for (const x of ["+20.9 kJ/mol", "−54.8 kJ/mol", "−33.9 kJ/mol", A.forward, "7.3 × 10⁻⁹"]) expect(read(container)).toContain(x);
    set(container, A.productRatio, 3);
    expect(read(container)).toContain("+49.4 kJ/mol");
    expect(read(container)).toContain(A.forward);
    set(container, A.productRatio, -1.8);
    set(container, A.atpRatio, -4.5);
    expect(read(container)).toContain(A.forward);
    set(container, A.atpRatio, -4.7);
    expect(read(container)).toContain(A.backward);
  });

  it("FIG.33d", () => {
    const { container } = mount(BenardCellsScene, desk);
    for (const x of ["2,652", "0.97 K", "× 1.51", B.none]) expect(read(container)).toContain(x);
    set(container, B.difference, 2);
    expect(read(container)).toContain("9.73 mW");
    set(container, B.difference, 0.7);
    expect(read(container)).toContain("× 1.00");
  });
});
