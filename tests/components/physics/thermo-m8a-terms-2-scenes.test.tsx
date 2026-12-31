// Layout and number tests for the figures of the terms vapour-compression-cycle, refrigerant, joule-thomson-effect
// and dewar-flask (wave 8a, set 2). Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { PressureEnthalpyScene } from "@/components/physics/dictionary-thermodynamics/pressure-enthalpy-scene";
import { BoilingPressuresScene } from "@/components/physics/dictionary-thermodynamics/boiling-pressures-scene";
import { LeakedKilogramScene } from "@/components/physics/dictionary-thermodynamics/leaked-kilogram-scene";
import { PorousPlugScene } from "@/components/physics/dictionary-thermodynamics/porous-plug-scene";
import { FlaskLeakScene } from "@/components/physics/dictionary-thermodynamics/flask-leak-scene";
import { EmptyingGapScene } from "@/components/physics/dictionary-thermodynamics/emptying-gap-scene";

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

const H = scenes.pressureEnthalpy;
const B = scenes.boilingPressures;
const L = scenes.leakedRefrigerant;
const P = scenes.porousPlug;
const F = scenes.flaskLeak;
const E = scenes.emptyingGap;

describe.each(VIEWS)("$name", (view) => {
  it("pressure and enthalpy", () => {
    const { container } = mount(PressureEnthalpyScene, view);
    for (const cold of [-40, -25, -20])
      for (const hot of [30, 40, 55])
        for (const q of [50, 100]) {
          set(container, H.cold, cold);
          set(container, H.hot, hot);
          set(container, H.quality, q);
          checkLayout(lastDraw(container), `${cold}, ${hot}, ${q}`);
        }
  });
  it("boiling pressures", () => {
    const { container } = mount(BoilingPressuresScene, view);
    for (const name of Object.values(B.fluids)) {
      click(container, name);
      for (const [c, h] of [[-40, 25], [-25, 40], [5, 60]]) {
        set(container, B.cold, c);
        set(container, B.hot, h);
        checkLayout(lastDraw(container), `${name}, ${c}`);
      }
    }
  });
  it("leaked refrigerant", () => {
    const { container } = mount(LeakedKilogramScene, view);
    for (const name of Object.values(L.fluids)) {
      click(container, name);
      checkLayout(lastDraw(container), name);
      expect(labels.filter((l) => Object.values(L.fluids).includes(l.text)).length, name).toBeGreaterThanOrEqual(3);
    }
  });
  it("porous plug", () => {
    const { container } = mount(PorousPlugScene, view);
    for (const name of Object.values(P.gases)) {
      click(container, name);
      for (const p of [5, 20, 40]) {
        set(container, P.pressure, p);
        checkLayout(lastDraw(container), `${name}, ${p}`);
      }
    }
  });
  it("flask", () => {
    const { container } = mount(FlaskLeakScene, view);
    for (const name of Object.values(F.walls)) {
      click(container, name);
      checkLayout(lastDraw(container), name);
    }
  });
  it("gap", () => {
    const { container } = mount(EmptyingGapScene, view);
    for (const name of [E.glass, E.silver]) {
      click(container, name);
      for (const g of [2, 20])
        for (const p of [-3, 5]) {
          set(container, E.gap, g);
          set(container, E.pressure, p);
          checkLayout(lastDraw(container), `${name}, ${g}, ${p}`);
        }
    }
  });
});

describe("the numbers the guides promise", () => {
  const read = (c: HTMLElement) => c.querySelector("dl")!.textContent ?? "";
  const expectAll = (c: HTMLElement, texts: string[]) => texts.forEach((x) => expect(read(c)).toContain(x));

  it("pressure and enthalpy", () => {
    const { container } = mount(PressureEnthalpyScene, VIEWS[3]);
    expectAll(container, ["225 kJ/kg", "117 kJ/kg", "341 kJ/kg", "1.92", "40 %", "9.1"]);
    set(container, H.quality, 100);
    expectAll(container, ["2.75"]);
    set(container, H.quality, 70);
    set(container, H.cold, -20);
    set(container, H.hot, 30);
    expectAll(container, ["2.82"]);
  });
  it("boiling pressures", () => {
    const { container } = mount(BoilingPressuresScene, VIEWS[3]);
    expectAll(container, ["0.584 bar", "5.31 bar"]);
    click(container, B.fluids.ammonia);
    expectAll(container, ["1.51 bar", "15.5 bar", "0.574 L/kJ"]);
    click(container, B.fluids.carbonDioxide);
    expectAll(container, [B.gas]);
    set(container, B.hot, 25);
    expectAll(container, ["64.3 bar"]);
    click(container, B.fluids.water);
    set(container, B.cold, 5);
    expectAll(container, ["0.00873 bar", "59.1 L/kJ"]);
    click(container, B.fluids.isobutane);
    expectAll(container, ["0.571 L/kJ"]);
  });
  it("leaked refrigerant", () => {
    const { container } = mount(LeakedKilogramScene, VIEWS[3]);
    expectAll(container, ["24 %", "153 kg", "1,530"]);
    click(container, L.fluids.r12);
    set(container, L.setYears, 100);
    expectAll(container, ["38 %", "1,250 kg"]);
    click(container, L.fluids.propane);
    expectAll(container, ["13 days", "2 g"]);
    click(container, L.fluids.r32);
    set(container, L.charge, 1000);
    expectAll(container, ["771 kg"]);
  });
  it("porous plug", () => {
    const { container } = mount(PorousPlugScene, VIEWS[3]);
    expectAll(container, ["292.1 K", "−7.9 K", "+57 J/mol"]);
    click(container, P.gases.carbonDioxide);
    expectAll(container, ["−53.9 K"]);
    click(container, P.gases.helium);
    expectAll(container, ["+2.4 K", "+25 J/mol"]);
  });
  it("flask", () => {
    const { container } = mount(FlaskLeakScene, VIEWS[3]);
    expectAll(container, ["0.23 W", "0.28 W", "0.51 W", "3.6 days"]);
    click(container, F.walls.single);
    expectAll(container, ["130 W", "20 minutes"]);
    click(container, F.walls.air);
    expectAll(container, ["56 W"]);
    click(container, F.walls.vacuum);
    expectAll(container, ["19 W"]);
    click(container, F.walls.silvered);
    click(container, F.liquids.helium);
    expectAll(container, ["70 minutes"]);
    click(container, `${F.baths.nitrogen}, 77 K`);
    expectAll(container, ["7.6 hours", "1.0 mW"]);
  });
  it("gap", () => {
    const { container } = mount(EmptyingGapScene, VIEWS[3]);
    expectAll(container, ["717 W/m²", "4.6 W/m²"]);
    set(container, E.pressure, 0);
    expectAll(container, ["193 W/m²", "4.3 mm"]);
    set(container, E.pressure, -2);
    expectAll(container, ["2.6 W/m²"]);
    click(container, E.glass);
    expectAll(container, ["374 W/m²"]);
    set(container, E.pressure, 5);
    expectAll(container, ["737 W/m²"]);
  });
});
