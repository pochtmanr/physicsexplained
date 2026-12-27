// Layout tests for the figures of thermodynamics/how-heat-travels (FIG.04)
// and phase-changes-and-latent-heat (FIG.05). Each scene is mounted at phone
// and desktop widths, inline and in full view, and drawn against a recording
// canvas. Every label must lie inside the canvas and no two labels may
// overlap, at the default settings and at both ends of every slider.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { HeatConductionBarScene } from "@/components/physics/how-heat-travels/heat-conduction-bar-scene";
import { HeatTransferRateScene } from "@/components/physics/how-heat-travels/heat-transfer-rate-scene";
import { ConvectionCellScene } from "@/components/physics/how-heat-travels/convection-cell-scene";
import { CoolingCupScene } from "@/components/physics/how-heat-travels/cooling-cup-scene";
import { BlackTwoGlobesScene } from "@/components/physics/phase-changes-and-latent-heat/black-two-globes-scene";
import { HeatingCurveScene } from "@/components/physics/phase-changes-and-latent-heat/heating-curve-scene";
import { PhaseDiagramScene } from "@/components/physics/phase-changes-and-latent-heat/phase-diagram-scene";
import { SupercoolingScene } from "@/components/physics/phase-changes-and-latent-heat/supercooling-scene";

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


const isScrubber = (input: HTMLInputElement) => input.getAttribute("aria-label") === scenes.controls.scrub;

/** Default, every slider at its minimum, every slider at its maximum; each also at the end of the run. */
function sweep(container: HTMLElement, where: string) {
  checkLayout(lastDraw(container), `${where}, default`);
  for (const end of ["min", "max"] as const) {
    setSliders(container, end, isScrubber);
    checkLayout(lastDraw(container), `${where}, sliders at ${end}, start of run`);
    const scrub = Array.from(container.querySelectorAll<HTMLInputElement>('input[type="range"]')).find(isScrubber);
    if (scrub) {
      for (const at of [scrub.max, String(Number(scrub.max) / 2), scrub.min]) {
        labels = [];
        act(() => {
          fireEvent.change(scrub, { target: { value: at } });
        });
        checkLayout(lastDraw(container), `${where}, sliders at ${end}, run at ${at}`);
      }
    }
  }
}

describe.each(VIEWS)("$name", (view) => {
  it("wall: labels fit for every material and setting", () => {
    const { container } = mount(HeatConductionBarScene, view);
    for (const material of Object.values(scenes.heatConductionBar.materials)) {
      click(container, material);
      for (const air of [scenes.heatConductionBar.off, scenes.heatConductionBar.on]) {
        click(container, air);
        sweep(container, `${material}, air layers ${air}`);
      }
    }
  });

  it("hand on a block: labels fit for every material and setting", () => {
    const { container } = mount(HeatTransferRateScene, view);
    for (const material of Object.values(scenes.heatTransferRate.materials)) {
      click(container, material);
      sweep(container, material);
    }
  });

  it("convection layer: labels fit at rest, convecting and in free fall", () => {
    const { container } = mount(ConvectionCellScene, view);
    sweep(container, "on Earth");
    click(container, scenes.convectionCell.freeFall);
    sweep(container, "free fall");
  });

  it("cooling cup: labels fit at every setting", () => {
    const { container } = mount(CoolingCupScene, view);
    sweep(container, "cup");
  });

  it("Black's two glasses: labels fit at every setting", () => {
    const { container } = mount(BlackTwoGlobesScene, view);
    sweep(container, "Black");
  });

  it("heating curve: labels fit at every setting", () => {
    const { container } = mount(HeatingCurveScene, view);
    sweep(container, "heating curve");
  });

  it("phase diagram: labels fit for both substances and both views", () => {
    const { container } = mount(PhaseDiagramScene, view);
    // Carbon dioxide and the melting view first, so that every pair of clicks changes something and redraws.
    for (const substance of [scenes.phaseDiagram.co2, scenes.phaseDiagram.water]) {
      for (const which of [scenes.phaseDiagram.viewMelting, scenes.phaseDiagram.viewWhole]) {
        click(container, substance);
        click(container, which);
        sweep(container, `${substance}, ${which}`);
      }
    }
  });

  it("supercooling: labels fit at every setting", () => {
    const { container } = mount(SupercoolingScene, view);
    sweep(container, "supercooling");
  });
});
