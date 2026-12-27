// Layout tests for the figures of FIG.16 (the ideal gas law).
// Each scene is mounted at phone and desktop widths, inline and in full view,
// and drawn against a recording canvas. Every label must lie inside the canvas
// and no two labels may overlap, at every mix of the ends of its sliders and at
// every choice of its buttons.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";

import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { BoyleTubeScene } from "@/components/physics/the-ideal-gas-law/boyle-tube-scene";
import { GasLawLinesScene } from "@/components/physics/the-ideal-gas-law/gas-law-lines-scene";
import { IdealVsRealGasScene } from "@/components/physics/the-ideal-gas-law/ideal-vs-real-gas-scene";
import { Z_ISOTHERMS } from "@/lib/physics/thermodynamics/compressibility-isotherms";
import { LINE_GASES } from "@/lib/physics/thermodynamics/gas-isobars";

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

const SYMBOL = { helium: "He", hydrogen: "H₂", nitrogen: "N₂", carbonDioxide: "CO₂" } as const;

describe.each(VIEWS)("$name", (view) => {
  it("FIG.16a: labels fit and keep apart", () => {
    const { container } = mount(BoyleTubeScene, view);
    const slider = container.querySelector<HTMLInputElement>('input[type="range"]')!;
    for (const graph of ["1/V", "V"]) {
      click(container, graph);
      for (let i = 0; i <= Number(slider.max); i++) {
        setRange(slider, String(i));
        checkLayout(lastDraw(container), `${graph}, reading ${i + 1}`);
      }
    }
  });

  it("FIG.16b: labels fit and keep apart", () => {
    const { container } = mount(GasLawLinesScene, view);
    for (const gas of LINE_GASES)
      for (const bar of ["1 bar", "4 bar"]) {
        click(container, SYMBOL[gas]);
        click(container, bar);
        sweep(container, `${gas}, ${bar}`);
      }
  });

  it("FIG.16c: labels fit and keep apart", () => {
    const { container } = mount(IdealVsRealGasScene, view);
    for (const gas of LINE_GASES) {
      click(container, SYMBOL[gas]);
      for (const { kelvin } of Z_ISOTHERMS[gas]) {
        click(container, `${kelvin} K`);
        sweep(container, `${gas}, ${kelvin} K`);
      }
    }
  });
});

describe("the numbers named in the guides", () => {
  it("FIG.16a: half the space, a quarter of it, and the worst reading", () => {
    const { container } = mount(BoyleTubeScene, VIEWS[3]);
    const s = scenes.boyleTube.readout;
    const slider = container.querySelector<HTMLInputElement>('input[type="range"]')!;
    setRange(slider, "12");
    expect(readout(container, s.air)).toBe("6 in");
    expect(readout(container, s.mercury)).toBe("29.7 in");
    setRange(slider, "24");
    expect(readout(container, s.pressure)).toBe("117.6 in");
    setRange(slider, "7");
    expect(readout(container, s.air)).toBe("8.5 in");
    expect(readout(container, s.law)).toBe("+1.2 %");
  });

  it("FIG.16b: pressure, amount and the end of the line", () => {
    const { container } = mount(GasLawLinesScene, VIEWS[3]);
    const s = scenes.gasLawLines.readout;
    const [temperature, amount] = Array.from(container.querySelectorAll<HTMLInputElement>('input[type="range"]'));
    // 24.95 litres
    expect(readout(container, s.volume)).toBe("25.0 L");
    click(container, "2 bar");
    expect(readout(container, s.volume)).toBe("12.5 L");
    click(container, "1 bar");
    setRange(amount!, "0.5");
    expect(readout(container, s.volume)).toBe("12.5 L");
    setRange(temperature!, "-200");
    expect(readout(container, s.volume)).toBe(scenes.gasLawLines.notGas);
    click(container, "CO₂");
    for (const [bar, zero] of [["4 bar", "−255.8 °C"], ["2 bar", "−264.4 °C"], ["1 bar", "−268.8 °C"]] as const) {
      click(container, bar);
      expect(readout(container, s.zero)).toBe(zero);
    }
  });

  it("FIG.16c: the step of nitrogen, and a gas without the temperature on show", () => {
    const { container } = mount(IdealVsRealGasScene, VIEWS[3]);
    const s = scenes.idealVsRealGas.readout;
    const slider = container.querySelector<HTMLInputElement>('input[type="range"]')!;
    click(container, "300 K");
    setRange(slider, "3");
    expect(readout(container, s.real)).toBe("1.97");
    expect(readout(container, s.vdw)).toBe("2.25");
    click(container, "110 K");
    setRange(slider, "1.16");
    expect(readout(container, s.real)).toBe("0.72");
    setRange(slider, "1.18");
    expect(readout(container, s.real)).toBe("0.07");
    click(container, "He");
    expect(container.querySelector('[role="group"] button[aria-pressed="true"]')?.textContent ?? "300 K").toBe("300 K");
  });
});
