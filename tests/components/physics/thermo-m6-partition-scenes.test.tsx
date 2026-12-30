// Layout tests for the figures of FIG.21 (the partition function).
// Each scene is mounted at phone and desktop widths, inline and in full view,
// and drawn against a recording canvas. Every label must lie inside the canvas
// and no two labels may overlap, at every mix of the ends of its sliders.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { SumOverStatesScene } from "@/components/physics/the-partition-function/sum-over-states-scene";
import { TwoLevelSystemScene } from "@/components/physics/the-partition-function/two-level-system-scene";
import { PartitionToThermoScene } from "@/components/physics/the-partition-function/partition-to-thermo-scene";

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
let frames: { id: number; cb: FrameRequestCallback }[] = [];
let lastId = 0;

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
  // Everything is on screen, so that the wall scene runs.
  class IOShim {
    constructor(private cb: IntersectionObserverCallback) {}
    observe() {
      this.cb([{ isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
    }
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { IntersectionObserver: typeof IOShim }).IntersectionObserver = IOShim;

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
  globalThis.requestAnimationFrame = ((cb: FrameRequestCallback) => {
    frames.push({ id: ++lastId, cb });
    return lastId;
  }) as typeof requestAnimationFrame;
  globalThis.cancelAnimationFrame = (id: number) => {
    frames = frames.filter((f) => f.id !== id);
  };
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

const readout = (container: HTMLElement, label: string) =>
  Array.from(container.querySelectorAll("dt")).find((dt) => dt.textContent === label)?.nextElementSibling?.textContent;

describe.each(VIEWS)("$name", (view) => {
  it("FIG.21a: labels fit and keep apart", () => {
    const { container } = mount(SumOverStatesScene, view);
    sweep(container, "stairs");
  });

  it("FIG.21b: labels fit and keep apart", () => {
    const { container } = mount(TwoLevelSystemScene, view);
    sweep(container, "two levels");
  });

  it("FIG.21c: labels fit and keep apart for every system", () => {
    const m = scenes.partitionToThermo.models;
    const { container } = mount(PartitionToThermoScene, view);
    for (const name of [m.twoLevel, m.oscillator, m.argon]) {
      click(container, name);
      sweep(container, name);
    }
  });
});

describe("the numbers the guides promise", () => {
  const slider = (container: HTMLElement, i: number) =>
    container.querySelectorAll<HTMLInputElement>('input[type="range"]')[i];

  it("FIG.21a", () => {
    const { container } = mount(SumOverStatesScene, VIEWS[3]);
    expect(readout(container, "Z")).toBe("1.61");
    expect(readout(container, "k_BT")).toBe("25.9 meV");
    expect(readout(container, scenes.sumOverStates.next)).toBe("0.38");
    setRange(slider(container, 1), "1200");
    expect(readout(container, "Z")).toBe("4.66");
    expect(readout(container, scenes.sumOverStates.lowest)).toBe("21 %");
    setRange(slider(container, 0), "10");
    expect(readout(container, "Z")).toBe("10.85");
    setRange(slider(container, 0), "200");
    setRange(slider(container, 1), "300");
    expect(readout(container, "Z")).toBe("1.00");
  });

  it("FIG.21b", () => {
    const m = scenes.twoLevelSystem;
    const { container } = mount(TwoLevelSystemScene, VIEWS[3]);
    expect(readout(container, m.upper)).toBe("8.5 %");
    expect(readout(container, "C")).toBe("0.44 k_B");
    click(container, m.presets.cold);
    expect(readout(container, m.upper)).toBe("0.005 %");
    expect(readout(container, "C")).toBe("0.00 k_B");
    click(container, m.presets.hot);
    expect(readout(container, m.ground)).toBe("58.3 %");
    expect(readout(container, "C")).toBe("0.03 k_B");
  });

  it("FIG.21c", () => {
    const m = scenes.partitionToThermo.models;
    const { container } = mount(PartitionToThermoScene, VIEWS[3]);
    setRange(slider(container, 0), "3");
    expect(readout(container, "S")).toBe("0.68 k_B");
    click(container, m.oscillator);
    expect(readout(container, "Z")).toBe("1.58");
    expect(readout(container, "C_V")).toBe("0.92 k_B");
    setRange(slider(container, 0), "0.2");
    expect(readout(container, "C_V")).toBe("0.17 k_B");
    click(container, m.argon);
    expect(readout(container, "S")).toBe("154.8 J/(mol·K)");
    expect(readout(container, "C_V")).toBe("12.47 J/(mol·K)");
    expect(readout(container, "F")).toBe("−42.4 kJ/mol");
  });
});
