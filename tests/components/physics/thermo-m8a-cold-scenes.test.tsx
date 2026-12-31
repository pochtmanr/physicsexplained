// Layout and number tests for the figures of thermodynamics/the-approach-to-absolute-zero (FIG.29). Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { CoolingTimelineScene } from "@/components/physics/the-approach-to-absolute-zero/cooling-timeline-scene";
import { JouleThomsonInversionScene } from "@/components/physics/the-approach-to-absolute-zero/joule-thomson-inversion-scene";
import { AdiabaticDemagnetisationScene } from "@/components/physics/the-approach-to-absolute-zero/adiabatic-demagnetisation-scene";
import { DopplerCoolingScene } from "@/components/physics/the-approach-to-absolute-zero/doppler-cooling-scene";
import { COLD_STEPS } from "@/lib/physics/thermodynamics/cold-frontier";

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

const C = scenes.coolingTimeline;
const J = scenes.jouleThomsonInversion;
const A = scenes.adiabaticDemagnetisation;
const D = scenes.dopplerCooling;

describe.each(VIEWS)("$name", (view) => {
  it("timeline: labels fit at every landmark", () => {
    const { container } = mount(CoolingTimelineScene, view);
    COLD_STEPS.forEach((s, i) => {
      set(container, C.landmark, i);
      checkLayout(lastDraw(container), s.key);
    });
  });

  it("throttle: labels fit for the three gases at every temperature", () => {
    const { container } = mount(JouleThomsonInversionScene, view);
    for (const gas of [J.nitrogen, J.hydrogen, J.helium]) {
      click(container, gas);
      checkLayout(lastDraw(container), gas);
      for (const log of [0.7, 1.4, 2, 2.6, 3]) {
        // The slider starts at the boiling point of the gas.
        if (log < { [J.nitrogen]: 1.9, [J.hydrogen]: 1.4, [J.helium]: 0.7 }[gas]!) continue;
        set(container, J.start, log);
        checkLayout(lastDraw(container), `${gas} ${log}`);
      }
    }
  });

  it("magnetic cooling: labels fit at every field and time", () => {
    const { container } = mount(AdiabaticDemagnetisationScene, view);
    for (const high of [0.5, 2, 4]) {
      set(container, A.high, high);
      for (const low of [0, 0.5]) {
        set(container, A.low, low);
        for (const time of [0, 0.4, 1.5, 3.5, 6, 7.6, 8]) {
          set(container, scenes.controls.scrub, time);
          checkLayout(lastDraw(container), `${high} T, ${low} T, ${time} s`);
        }
      }
    }
  });

  it("Doppler cooling: labels fit at every setting", () => {
    const { container } = mount(DopplerCoolingScene, view);
    for (const d of [-3, -1, 0, 2]) {
      set(container, D.detuning, d);
      for (const v of [-15, 0, 15]) {
        set(container, D.speed, v);
        checkLayout(lastDraw(container), `${d}, ${v}`);
      }
    }
  });
});

describe("the numbers the guides promise", () => {
  const view = VIEWS[3];
  it("throttle", () => {
    const { container } = mount(JouleThomsonInversionScene, view);
    expect(container.textContent).toContain("+0.02 K/bar");
    expect(container.textContent).toContain(J.warms);
    set(container, J.start, 1.885);
    expect(container.textContent).toContain("−0.18 K/bar");
    click(container, J.helium);
    expect(container.textContent).toContain(J.warms);
    set(container, J.start, 1.145);
    expect(container.textContent).toContain("−0.17 K/bar");
    click(container, J.nitrogen);
    set(container, J.start, 2.845);
    expect(container.textContent).toContain(J.disagree);
  });
  it("magnetic cooling", () => {
    const { container } = mount(AdiabaticDemagnetisationScene, view);
    expect(container.textContent).toContain("26.6 mK");
    set(container, A.low, 0.5);
    expect(container.textContent).toContain("326 mK");
    expect(container.textContent).toContain("325 mK");
    set(container, A.low, 0);
    set(container, A.high, 4);
    expect(container.textContent).toContain("13.3 mK");
  });
  it("Doppler cooling", () => {
    const { container } = mount(DopplerCoolingScene, view);
    expect(container.textContent).toContain("−5.90 km/s²");
    expect(container.textContent).toContain(D.slows);
    set(container, D.speed, -3);
    expect(container.textContent).toContain("5.90 km/s²");
    set(container, D.detuning, -0.5);
    expect(container.textContent).toContain("146 µK");
    set(container, D.detuning, -3);
    expect(container.textContent).toContain("449 µK");
    set(container, D.detuning, 1);
    expect(container.textContent).toContain(D.speeds);
    expect(container.textContent).toContain(D.noLimit);
  });
  it("timeline", () => {
    const { container } = mount(CoolingTimelineScene, view);
    expect(container.textContent).toContain("2.2");
    click(container, `◆ ${C.gas}`);
    expect(container.textContent).toContain("9.7 pK");
    expect(container.textContent).toContain("13.5");
  });
});
