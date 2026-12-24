// The capacitance figures: every canvas label stays inside the drawing and
// clear of the others, on a phone, on a laptop and in full view on a large
// screen, at both ends of every slider and in every mode.
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { CapacitorChargingScene } from "@/components/physics/capacitor-charging-scene";
import { EnergyDensityScene } from "@/components/physics/energy-density-scene";
import { ParallelPlateCapacitorScene } from "@/components/physics/parallel-plate-capacitor-scene";
import { PlateSeparationScene } from "@/components/physics/plate-separation-scene";

interface Box { text: string; x0: number; x1: number; y0: number; y1: number }
let boxes: Box[] = [];
let boxWidth = 640;
let frame: FrameRequestCallback | null = null;

beforeAll(() => {
  // Text is measured as monospace: 0.6 em wide.
  const state: Record<string, unknown> = { font: "12px x", textAlign: "left", textBaseline: "middle" };
  const size = () => parseFloat(String(state.font));
  const ctx = new Proxy(state, {
    get: (s, prop: string) => {
      if (prop === "measureText") {
        return (text: string) => ({ width: text.length * size() * 0.6, actualBoundingBoxAscent: size() * 0.4, actualBoundingBoxDescent: size() * 0.4 });
      }
      if (prop === "setTransform") return () => { boxes = []; };
      if (prop === "fillText") {
        return (text: string, x: number, y: number) => {
          const w = text.length * size() * 0.6;
          const x0 = s.textAlign === "center" ? x - w / 2 : x;
          boxes.push({ text, x0, x1: x0 + w, y0: y - size() * 0.4, y1: y + size() * 0.4 });
        };
      }
      return prop in s ? s[prop] : () => {};
    },
    set: (s, prop: string, value) => { s[prop] = value; return true; },
  }) as unknown as CanvasRenderingContext2D;
  HTMLCanvasElement.prototype.getContext = (() => ctx) as never;
  class SizedObserver {
    constructor(private cb: ResizeObserverCallback) {}
    observe(target: Element) {
      this.cb([{ target, contentRect: { width: boxWidth }, borderBoxSize: [{ blockSize: 0 }] } as never], this as never);
    }
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", SizedObserver);
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
});

beforeEach(() => {
  frame = null;
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => { frame = cb; return 1; });
  vi.stubGlobal("cancelAnimationFrame", () => { frame = null; });
});
afterEach(cleanup);

/** Lone + and − marks sit on the plates and may touch each other. */
const isMark = (b: Box) => b.text === "+" || b.text === "−";

function problems(width: number): string[] {
  const out: string[] = [];
  boxes.forEach((a, i) => {
    if (a.x0 < -0.5 || a.x1 > width + 0.5) out.push(`outside: ${a.text}`);
    for (const b of boxes.slice(i + 1)) {
      if (isMark(a) && isMark(b)) continue;
      if (a.x0 < b.x1 - 0.5 && b.x0 < a.x1 - 0.5 && a.y0 < b.y1 - 0.5 && b.y0 < a.y1 - 0.5) out.push(`${a.text} × ${b.text}`);
    }
  });
  return out;
}

const VIEWS = [
  { name: "320 px phone", width: 288, view: { expanded: false, availableHeight: null, scale: 1 } },
  { name: "390 px phone", width: 358, view: { expanded: false, availableHeight: null, scale: 1 } },
  { name: "1280 px, inline", width: 640, view: { expanded: false, availableHeight: null, scale: 1 } },
  { name: "phone, full view", width: 340, view: { expanded: true, availableHeight: 560, scale: 1 } },
  { name: "1280 px, full view", width: 800, view: { expanded: true, availableHeight: 560, scale: 1 } },
  { name: "2560 px, full view", width: 1400, view: { expanded: true, availableHeight: 1000, scale: 1.5 } },
];
const SCENES = { ParallelPlateCapacitorScene, EnergyDensityScene, PlateSeparationScene, CapacitorChargingScene };

function mount(Scene: () => React.ReactElement, { width, view }: (typeof VIEWS)[number]) {
  boxWidth = width;
  return render(
    <NextIntlClientProvider locale="en" messages={{ scenes }}>
      <SceneViewContext.Provider value={view}><Scene /></SceneViewContext.Provider>
    </NextIntlClientProvider>,
  );
}

const modeButtons = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLButtonElement>("button")).filter((b) => /^(connected|disconnected|1|2|4)$/.test(b.textContent ?? ""));

describe.each(Object.entries(SCENES))("%s", (_name, Scene) => {
  it.each(VIEWS)("keeps its labels apart: $name", (v) => {
    const { container } = mount(Scene, v);
    const found = new Set<string>();
    const look = () => {
      expect(boxes.length).toBeGreaterThan(0);
      problems(v.width).forEach((p) => found.add(p));
    };
    look();
    for (const button of modeButtons(container)) {
      fireEvent.click(button);
      look();
      for (const slider of Array.from(container.querySelectorAll<HTMLInputElement>("input[type=range]"))) {
        for (const value of [slider.min, slider.max]) {
          fireEvent.change(slider, { target: { value } });
          look();
        }
      }
    }
    expect([...found]).toEqual([]);
  });
});

describe("CapacitorChargingScene over a run", () => {
  const read = (root: HTMLElement) => root.querySelector("dl")!.textContent!;
  it.each(VIEWS)("keeps its labels apart from start to end: $name", (v) => {
    const { container } = mount(CapacitorChargingScene, v);
    for (const [button, heat] of [["1", "4.05 mJ"], ["4", "1.01 mJ"]]) {
      fireEvent.change(container.querySelector("input[type=range]")!, { target: { value: "2" } });
      fireEvent.click(modeButtons(container).find((b) => b.textContent === button)!);
      const found = new Set<string>();
      for (let now = 1000, k = 0; frame && k < 1200; k++, now += 16) {
        const cb = frame;
        frame = null;
        act(() => cb(now));
        problems(v.width).forEach((p) => found.add(p));
      }
      expect([...found]).toEqual([]);
      expect(read(container)).toContain(heat);
    }
  });
});

describe("what the readouts say", () => {
  const laptop = VIEWS[2];
  const read = (root: HTMLElement) => root.querySelector("dl")!.textContent!;
  const press = (root: HTMLElement, text: string) => fireEvent.click(modeButtons(root).find((b) => b.textContent === text)!);
  const slide = (root: HTMLElement, name: RegExp, value: number) => {
    const input = Array.from(root.querySelectorAll("input")).find((i) => name.test(i.getAttribute("aria-label") ?? ""))!;
    fireEvent.change(input, { target: { value: String(value) } });
  };

  it("FIG.05a: a slab with κ = 5, with and without the battery", () => {
    const { container } = mount(ParallelPlateCapacitorScene, laptop);
    for (const s of ["88.5 pF", "797 pC", "3.59 nJ"]) expect(read(container)).toContain(s);
    press(container, "disconnected");
    slide(container, /κ/, 5);
    for (const s of ["1.80 V", "797 pC", "717 pJ"]) expect(read(container)).toContain(s);
  });

  it("FIG.05c: opening the gap from 1 to 2 mm", () => {
    const { container } = mount(EnergyDensityScene, laptop);
    for (const s of ["10.0 kV/m", "443 µJ/m³", "4.43 nJ"]) expect(read(container)).toContain(s);
    slide(container, /Gap/, 2);
    expect(read(container)).toContain("2.21 nJ");
    slide(container, /Gap/, 1);
    press(container, "disconnected");
    slide(container, /Gap/, 2);
    for (const s of ["20.0 V", "443 µJ/m³", "8.85 nJ"]) expect(read(container)).toContain(s);
  });

  it("FIG.05d: the account with and without the battery", () => {
    const { container } = mount(PlateSeparationScene, laptop);
    for (const s of ["200 V", "443 µN", "hand443 nJ", "U885 nJ"]) expect(read(container)).toContain(s);
    press(container, "connected");
    for (const s of ["hand221 nJ", "battery−443 nJ", "U221 nJ"]) expect(read(container)).toContain(s);
    slide(container, /Gap/, 0.5);
    for (const s of ["1.77 mN", "hand−443 nJ", "battery885 nJ"]) expect(read(container)).toContain(s);
  });
});
