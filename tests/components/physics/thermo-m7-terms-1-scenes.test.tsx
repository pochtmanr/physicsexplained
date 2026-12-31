// Layout and number tests for the dictionary figures of wave 7, term set 1. Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { VapourBalanceScene } from "@/components/physics/dictionary-thermodynamics/vapour-balance-scene";
import { VapourCurvesScene } from "@/components/physics/dictionary-thermodynamics/vapour-curves-scene";
import { LatentHeatLineScene } from "@/components/physics/dictionary-thermodynamics/latent-heat-line-scene";
import { SealedVesselScene } from "@/components/physics/dictionary-thermodynamics/sealed-vessel-scene";
import { MoltenLayersScene } from "@/components/physics/dictionary-thermodynamics/molten-layers-scene";
import { FilmThicknessScene } from "@/components/physics/dictionary-thermodynamics/film-thickness-scene";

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
  { name: "vapour balance", Scene: VapourBalanceScene, buttons: [], slider: scenes.vapourBalance.temperature, values: [0, 20, 60] },
  { name: "vapour curves", Scene: VapourCurvesScene, buttons: [], slider: scenes.vapourCurves.setOutside, values: [30, 50, 70, 101, 130, 150] },
  { name: "latent heat line", Scene: LatentHeatLineScene, buttons: (["acetone", "ethanol", "water", "mercury"] as const).map((k) => scenes.latentHeatLine[k]) },
  {
    name: "sealed vessel", Scene: SealedVesselScene, buttons: Object.values(scenes.sealedVessel.fill),
    slider: scenes.sealedVessel.temperature, values: [5, 60, 100, 180, 250, 300, 320, 370, 400],
  },
  { name: "molten layers", Scene: MoltenLayersScene, buttons: [], slider: scenes.moltenLayers.temperature, values: [-38, -16, -3] },
  { name: "film thickness", Scene: FilmThicknessScene, buttons: Object.values(scenes.filmThickness.methods) },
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

  it("vapour balance", () => {
    const { container } = mount(VapourBalanceScene, VIEWS[3]);
    has(container, ["7.39 kPa", "7.75 kg"]);
    set(container, scenes.vapourBalance.height, 20);
    has(container, ["7.39 kPa"]);
    set(container, scenes.vapourBalance.temperature, 60);
    has(container, ["19.95"]);
  });
  it("vapour curves", () => {
    const { container } = mount(VapourCurvesScene, VIEWS[3]);
    has(container, ["34.4 °C", "78.2 °C", "99.9 °C"]);
    set(container, scenes.vapourCurves.setOutside, 30);
    has(container, ["69.1 °C", "4.1 °C"]);
    set(container, scenes.vapourCurves.setOutside, 150);
    has(container, ["111.3 °C"]);
  });
  it("latent heat line", () => {
    const { container } = mount(LatentHeatLineScene, VIEWS[3]);
    has(container, ["42.8 kJ/mol", "40.6"]);
    click(container, "mercury");
    has(container, ["61.2 kJ/mol", "59.1 kJ/mol"]);
    click(container, "acetone");
    has(container, ["30.9 kJ/mol", "29.1 kJ/mol"]);
  });
  it("sealed vessel", () => {
    const { container } = mount(SealedVesselScene, VIEWS[3]);
    has(container, ["101 kPa", "88.1%", "179 °C"]);
    set(container, scenes.sealedVessel.temperature, 180);
    has(container, [scenes.sealedVessel.state.vapour]);
    click(container, "70%");
    has(container, ["306 °C"]);
    click(container, "32%");
    has(container, ["374 °C"]);
  });
  it("molten layers", () => {
    const { container } = mount(MoltenLayersScene, VIEWS[3]);
    has(container, ["0.37 nm", "−16 °C"]);
    set(container, scenes.moltenLayers.temperature, -15);
    has(container, ["0.74 nm"]);
  });
  it("film thickness", () => {
    const { container } = mount(FilmThicknessScene, VIEWS[3]);
    has(container, ["32 nm (−1 °C)", "11 nm (−10 °C)"]);
    click(container, "X-ray absorption");
    has(container, ["2 nm (−2 °C)"]);
  });
});
