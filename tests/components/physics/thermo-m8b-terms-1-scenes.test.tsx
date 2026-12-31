// Layout and number tests for the figures of the terms bose-einstein-condensate, superfluidity
// and evaporative-cooling (wave 8b, set 1). Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { TrapLevelsScene } from "@/components/physics/dictionary-thermodynamics/trap-levels-scene";
import { CondensateFringesScene } from "@/components/physics/dictionary-thermodynamics/condensate-fringes-scene";
import { FilmFlowScene } from "@/components/physics/dictionary-thermodynamics/film-flow-scene";
import { CriticalSpeedScene } from "@/components/physics/dictionary-thermodynamics/critical-speed-scene";
import { EvaporationCutsScene } from "@/components/physics/dictionary-thermodynamics/evaporation-cuts-scene";
import { EvaporationRaceScene } from "@/components/physics/dictionary-thermodynamics/evaporation-race-scene";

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

const L = scenes.trapLevels;
const C = scenes.condensateFringes;
const F = scenes.filmFlow;
const V = scenes.criticalSpeed;
const E = scenes.evaporationCuts;
const R = scenes.evaporationRace;

describe.each(VIEWS)("$name", (view) => {
  it("levels of a trap", () => {
    const { container } = mount(TrapLevelsScene, view);
    for (const name of [L.bosons, L.named]) {
      click(container, name);
      for (const n of [5, 12, 30, 50, 57, 80]) {
        set(container, L.temperature, n);
        checkLayout(lastDraw(container), `${name}, ${n}`);
      }
    }
  });
  it("fringes", () => {
    const { container } = mount(CondensateFringesScene, view);
    for (const name of [C.warm, C.condensates]) {
      click(container, name);
      for (const d of [30, 90])
        for (const ms of [20, 60]) {
          set(container, C.apart, d);
          set(container, C.time, ms);
          click(container, C.run);
          checkLayout(lastDraw(container), `${name}, ${d}, ${ms}`);
        }
    }
  });
  it("film", () => {
    const { container } = mount(FilmFlowScene, view);
    for (const T of [1.2, 2, 2.4])
      for (const r of [2, 10]) {
        set(container, F.temperature, T);
        set(container, F.radius, r);
        checkLayout(lastDraw(container), `${T}, ${r}`);
      }
  });
  it("critical speed", () => {
    const { container } = mount(CriticalSpeedScene, view);
    for (const name of [V.helium, V.freeAtoms]) {
      click(container, name);
      for (const v of [5, 40, 60, 80, 100]) {
        set(container, V.speed, v);
        checkLayout(lastDraw(container), `${name}, ${v}`);
        expect(labels.some((l) => l.text.includes(`${v} m/s`)), `${name}, ${v}: name of the line`).toBe(true);
      }
    }
  });
  it("cuts", () => {
    const { container } = mount(EvaporationCutsScene, view);
    for (const n of [0, 1, 10])
      for (const eta of [2, 4, 8]) {
        set(container, E.cuts, n);
        set(container, E.edge, eta);
        checkLayout(lastDraw(container), `${n}, ${eta}`);
      }
  });
  it("race", () => {
    const { container } = mount(EvaporationRaceScene, view);
    for (const eta of [6, 7, 10])
      for (const i of [0, 3, 6]) {
        set(container, R.edge, eta);
        set(container, R.collisions, i);
        checkLayout(lastDraw(container), `${eta}, ${i}`);
      }
  });
});

describe("the numbers the guides promise", () => {
  const read = (c: HTMLElement) => c.querySelector("dl")!.textContent ?? "";
  const expectAll = (c: HTMLElement, texts: string[]) => texts.forEach((x) => expect(read(c)).toContain(x));

  it("levels of a trap", () => {
    const { container } = mount(TrapLevelsScene, VIEWS[3]);
    expectAll(container, ["1,600 (80%)", "6.3 levels", "57 nK"]);
    click(container, L.named);
    expectAll(container, ["6.5 ("]);
    click(container, L.bosons);
    set(container, L.temperature, 50);
    expectAll(container, ["358 (18%)"]);
    set(container, L.temperature, 57);
    expectAll(container, ["7.3 ("]);
    set(container, L.temperature, 10);
    expectAll(container, ["(99%)"]);
  });
  it("fringes", () => {
    const { container } = mount(CondensateFringesScene, VIEWS[3]);
    expectAll(container, ["15.1 µm", "1.15 mm/s"]);
    set(container, C.apart, 30);
    expectAll(container, ["23.1 µm"]);
    click(container, C.warm);
    expectAll(container, [C.none]);
  });
  it("film", () => {
    const { container } = mount(FilmFlowScene, VIEWS[3]);
    expectAll(container, ["1.08 cm/h", "25 cm/s", "2.8 h", "93%"]);
    set(container, F.temperature, 2);
    expectAll(container, ["0.54 cm/h", "45%"]);
    set(container, F.temperature, 2.2);
    expectAll(container, [F.none, F.never]);
  });
  it("critical speed", () => {
    const { container } = mount(CriticalSpeedScene, VIEWS[3]);
    expectAll(container, [V.noDrag, "58 m/s"]);
    set(container, V.speed, 58);
    expectAll(container, [V.drag]);
    set(container, V.speed, 5);
    click(container, V.freeAtoms);
    expectAll(container, [V.drag, "0 m/s"]);
  });
  it("cuts", () => {
    const { container } = mount(EvaporationCutsScene, VIEWS[3]);
    expectAll(container, ["100%", "24%"]);
    set(container, E.cuts, 1);
    expectAll(container, ["76%", "74% of the start"]);
    set(container, E.cuts, 10);
    expectAll(container, ["6.6%", "5.2%", "× 480"]);
    set(container, E.edge, 8);
    expectAll(container, ["87%", "74%"]);
    set(container, E.edge, 2);
    expectAll(container, ["68%"]);
  });
  it("race", () => {
    const { container } = mount(EvaporationRaceScene, VIEWS[3]);
    expectAll(container, [R.condensed, "6.5 million", "800 nK"]);
    set(container, R.edge, 10);
    expectAll(container, [R.lost]);
    set(container, R.collisions, 6);
    expectAll(container, ["110 million", "2.1 µK"]);
    set(container, R.collisions, 0);
    for (let eta = 6; eta <= 10; eta += 0.5) {
      set(container, R.edge, eta);
      expectAll(container, [R.lost]);
    }
  });
});
