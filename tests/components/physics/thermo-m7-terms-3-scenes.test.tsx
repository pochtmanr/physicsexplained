// Layout tests for the dictionary figures of thermodynamics wave 7, term set 3.
// Each scene is mounted at phone and desktop widths, inline and in full view,
// and drawn against a recording canvas. Every label must lie inside the canvas
// and no two labels may overlap, at the default settings and at every mix of the
// ends of its sliders.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { BlockSpinScene } from "@/components/physics/dictionary-thermodynamics/block-spin-scene";
import { CouplingStaircaseScene } from "@/components/physics/dictionary-thermodynamics/coupling-staircase-scene";
import { AlloyOrderScene } from "@/components/physics/dictionary-thermodynamics/alloy-order-scene";
import { SmoothOrJumpScene } from "@/components/physics/dictionary-thermodynamics/smooth-or-jump-scene";
import { SelfConsistentFieldScene } from "@/components/physics/dictionary-thermodynamics/self-consistent-field-scene";
import { AverageAgainstExactScene } from "@/components/physics/dictionary-thermodynamics/average-against-exact-scene";
import { CorrelationDecayScene } from "@/components/physics/dictionary-thermodynamics/correlation-decay-scene";
import { CorrelationReachScene } from "@/components/physics/dictionary-thermodynamics/correlation-reach-scene";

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
            if (text === "") return;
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

function click(container: HTMLElement, text: string) {
  const button = Array.from(container.querySelectorAll("button")).find((b) => b.textContent === text);
  expect(button, text).toBeDefined();
  // The button of the state already shown causes no redraw: keep the last record.
  const before = labels;
  labels = [];
  act(() => {
    fireEvent.click(button!);
  });
  if (labels.length === 0) labels = before;
}

const isScrubber = (input: HTMLInputElement) => input.getAttribute("aria-label") === scenes.controls.scrub;

const setRange = (input: HTMLInputElement, value: string) => {
  if (input.value === value) return;
  // A scene may hold a slider back; without a redraw the last record stands.
  const before = labels;
  labels = [];
  act(() => {
    fireEvent.change(input, { target: { value } });
  });
  if (labels.length === 0) labels = before;
};

/** Every mix of least, default and largest slider values; animated scenes also through the run. */
function sweep(container: HTMLElement, where: string) {
  checkLayout(lastDraw(container), `${where}, default`);
  const all = Array.from(container.querySelectorAll<HTMLInputElement>('input[type="range"]'));
  const scrub = all.find(isScrubber);
  const inputs = all.filter((i) => !isScrubber(i));
  const values = inputs.map((i) => [i.min, i.value, i.max]);
  const mixes = values.reduce<string[][]>((acc, vs) => acc.flatMap((m) => vs.map((v) => [...m, v])), [[]]);
  for (const mix of mixes) {
    inputs.forEach((input, i) => setRange(input, mix[i]));
    const at = `${where}, sliders ${mix.join(" / ")}`;
    checkLayout(lastDraw(container), at);
    if (!scrub) continue;
    for (const f of [0, 0.5, 1]) {
      setRange(scrub, String(Number(scrub.max) * f));
      checkLayout(lastDraw(container), `${at}, run at ${f}`);
    }
  }
}

describe.each(VIEWS)("$name", (view) => {
  const { blockSpin: b, couplingStaircase: c, alloyOrder: a, averageAgainstExact: e, correlationReach: r } = scenes;
  const cases: [string, ComponentType, readonly string[]][] = [
    ["BlockSpin", BlockSpinScene, [b.below, b.critical, b.above]],
    ["CouplingStaircase", CouplingStaircaseScene, [c.chain, c.square]],
    ["AlloyOrder", AlloyOrderScene, [a.atoms, a.places]],
    ["SmoothOrJump", SmoothOrJumpScene, []],
    ["SelfConsistentField", SelfConsistentFieldScene, []],
    ["AverageAgainstExact", AverageAgainstExactScene, [e.chain, e.square, e.cubic]],
    ["CorrelationDecay", CorrelationDecayScene, []],
    ["CorrelationReach", CorrelationReachScene, [r.co2, r.xenon]],
  ];
  it.each(cases)("%s: labels fit and keep apart", (_name, Scene, buttons) => {
    const { container } = mount(Scene, view);
    if (buttons.length === 0) sweep(container, "only state");
    for (const b of buttons) {
      click(container, b);
      sweep(container, b);
    }
  });
});

const values = (container: HTMLElement) => Array.from(container.querySelectorAll("dd")).map((d) => d.textContent);
const sliders = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLInputElement>('input[type="range"]')).filter((i) => !isScrubber(i));

describe("the figures show the numbers their guides quote", () => {
  it("BlockSpin", () => {
    const { container } = mount(BlockSpinScene, VIEWS[3]);
    expect(values(container)[0]).toBe("243 × 243");
    expect(values(container)[3]).toBe("∞");
    click(container, scenes.blockSpin.above);
    expect(values(container)[2]).toBe("80.2%");
    setRange(sliders(container)[0], "3");
    expect(values(container)[0]).toBe("9 × 9");
    expect(values(container).slice(2)).toEqual(["56.3%", "0.4"]);
  });
  it("CouplingStaircase", () => {
    const { container } = mount(CouplingStaircaseScene, VIEWS[3]);
    const [start, steps] = sliders(container);
    setRange(steps, "8");
    expect(values(container)).toEqual(["0.99 J/k", "3.28 J/k", "256"]);
    setRange(start, "3.4");
    expect(values(container)[0]).toBe("72.71 J/k");
    click(container, scenes.couplingStaircase.chain);
    expect(values(container)[1]).toBe("none");
  });
  it("AlloyOrder", () => {
    const { container } = mount(AlloyOrderScene, VIEWS[3]);
    expect(values(container)).toEqual(["50%", "100%", "+1.00", "±0.95"]);
    setRange(sliders(container)[0], "1.5");
    expect(values(container)[3]).toBe("0");
  });
  it("SmoothOrJump", () => {
    const { container } = mount(SmoothOrJumpScene, VIEWS[3]);
    expect(values(container)).toEqual(["0.831", "0.661", "0.554"]);
    setRange(sliders(container)[0], "0.999");
    expect(values(container)[2]).toBe("0.433");
    setRange(sliders(container)[0], "1.001");
    expect(values(container)).toEqual(["0.000", "0.000", "0.000"]);
    setRange(sliders(container)[0], "0.8");
    expect(values(container)).toEqual(["0.954", "0.933", "0.717"]);
  });
  it("SelfConsistentField", () => {
    const { container } = mount(SelfConsistentFieldScene, VIEWS[3]);
    const [tau, guess, field] = sliders(container);
    expect(values(container)).toEqual(["0.710", "3", "1.25"]);
    setRange(guess, "0");
    expect(values(container)[0]).toBe("0.000");
    setRange(guess, "-0.6");
    setRange(field, "0.1");
    expect(values(container).slice(0, 2)).toEqual(["0.816", "1"]);
    setRange(field, "0");
    setRange(tau, "1.2");
    expect(values(container).slice(0, 2)).toEqual(["0.000", "1"]);
  });
  it("AverageAgainstExact", () => {
    const { container } = mount(AverageAgainstExactScene, VIEWS[3]);
    expect(values(container)).toEqual(["0.907", "0.000", "0.567"]);
    click(container, scenes.averageAgainstExact.cubic);
    expect(values(container)).toEqual(["0.907", "0.862", "0.752"]);
    setRange(sliders(container)[0], "0.3");
    expect(values(container).slice(0, 2)).toEqual(["0.997", "0.997"]);
  });
  it("CorrelationDecay", () => {
    const { container } = mount(CorrelationDecayScene, VIEWS[3]);
    const [kelvin, distance] = sliders(container);
    expect(values(container)).toEqual(["6.0 sites", "0.12", "56%"]);
    setRange(distance, "12");
    setRange(kelvin, "2.35");
    expect(values(container)).toEqual(["16.3 sites", "0.11", "56%"]);
    setRange(kelvin, "3");
    expect(values(container)[2]).toBe("50%");
    setRange(kelvin, "4.5");
    setRange(distance, "4");
    expect(values(container)[1]).toBe("< 0.01");
  });
  it("CorrelationReach", () => {
    const { container } = mount(CorrelationReachScene, VIEWS[3]);
    expect(values(container)).toEqual(["5.50 nm", "17", "2.62 nm"]);
    setRange(sliders(container)[0], "5");
    expect(values(container)).toEqual(["427 nm", "1300", "82.7 nm"]);
  });
});
