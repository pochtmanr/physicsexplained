// The dictionary figures on capacitors: every canvas label stays inside the drawing and clear of the
// others at every size, choice and end of a slider, and the numbers quoted in the guides are the ones shown.
import { cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { BallFieldEnergyScene } from "@/components/physics/dictionary-electrostatics/ball-field-energy-scene";
import { CapacitorNetworkScene } from "@/components/physics/dictionary-electrostatics/capacitor-network-scene";
import { CapacitorShapesScene } from "@/components/physics/dictionary-electrostatics/capacitor-shapes-scene";
import { CapacitorSmoothingScene } from "@/components/physics/dictionary-electrostatics/capacitor-smoothing-scene";
import { CapacitorTimerScene } from "@/components/physics/dictionary-electrostatics/capacitor-timer-scene";
import { FaradPlatesScene } from "@/components/physics/dictionary-electrostatics/farad-plates-scene";
import { FaradTankScene } from "@/components/physics/dictionary-electrostatics/farad-tank-scene";
import { LeydenBatteryScene } from "@/components/physics/dictionary-electrostatics/leyden-battery-scene";
import { LeydenJarChargingScene } from "@/components/physics/dictionary-electrostatics/leyden-jar-charging-scene";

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
      if (prop === "createRadialGradient") return () => ({ addColorStop() {} });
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

const SCENES = {
  BallFieldEnergyScene,
  CapacitorNetworkScene,
  CapacitorShapesScene,
  CapacitorSmoothingScene,
  CapacitorTimerScene,
  FaradPlatesScene,
  FaradTankScene,
  LeydenBatteryScene,
  LeydenJarChargingScene,
};

function mount(Scene: () => React.ReactElement, { width, view }: (typeof VIEWS)[number]) {
  boxWidth = width;
  return render(
    <NextIntlClientProvider locale="en" messages={{ scenes }}>
      <SceneViewContext.Provider value={view}><Scene /></SceneViewContext.Provider>
    </NextIntlClientProvider>,
  );
}

const choices = (root: HTMLElement) => Array.from(root.querySelectorAll<HTMLButtonElement>("button[aria-pressed], [role=radio]"));

describe.each(Object.entries(SCENES))("%s", (_name, Scene) => {
  it.each(VIEWS)("keeps its labels apart: $name", (v) => {
    const { container } = mount(Scene, v);
    const found = new Set<string>();
    const look = () => {
      expect(boxes.length).toBeGreaterThan(0);
      problems(v.width).forEach((p) => found.add(p));
    };
    const slide = () => {
      for (const slider of Array.from(container.querySelectorAll<HTMLInputElement>("input[type=range]"))) {
        const start = slider.value;
        for (const value of [slider.min, slider.max, start]) {
          fireEvent.change(slider, { target: { value } });
          look();
        }
      }
    };
    look();
    slide();
    choices(container).forEach((_, i) => {
      fireEvent.click(choices(container)[i]);
      look();
      slide();
    });
    expect([...found]).toEqual([]);
  });
});

describe("the numbers in the guides", () => {
  const read = (root: HTMLElement) => root.querySelector("dl")!.textContent!;
  const press = (root: HTMLElement, text: string) =>
    fireEvent.click(Array.from(root.querySelectorAll("button")).find((b) => b.textContent === text)!);
  const slide = (root: HTMLElement, name: string, value: number) => {
    const input = Array.from(root.querySelectorAll("input")).find((i) => i.getAttribute("aria-label") === name);
    fireEvent.change(input!, { target: { value: String(value) } });
  };
  const seeing = (root: HTMLElement, ...texts: string[]) => texts.forEach((s) => expect(read(root)).toContain(s));

  it("capacitor network", () => {
    const { container: c } = mount(CapacitorNetworkScene, VIEWS[2]);
    seeing(c, "8.0", "96");
    press(c, "In series");
    seeing(c, "1.5", "18");
  });
  it("Leyden battery", () => {
    const { container: c } = mount(LeydenBatteryScene, VIEWS[2]);
    seeing(c, "6.00 nF", "120 µC", "1.20 J", "12.2 cm");
  });
  it("Leyden jar", () => {
    const { container: c } = mount(LeydenJarChargingScene, VIEWS[2]);
    const time = c.querySelector<HTMLInputElement>("input[type=range]")!;
    fireEvent.change(time, { target: { value: time.max } });
    seeing(c, "13.4 µC", "134 mJ", "20.0 kV");
    press(c, "On an insulating stand");
    fireEvent.change(time, { target: { value: time.max } });
    seeing(c, "197 nC", "295 V");
  });
  it("farad plates", () => {
    const { container: c } = mount(FaradPlatesScene, VIEWS[2]);
    seeing(c, "10.6 km");
    press(c, "Oxide film, 14 nm");
    seeing(c, "13 m");
  });
  it("charged ball", () => {
    const { container: c } = mount(BallFieldEnergyScene, VIEWS[2]);
    seeing(c, "35.8 mJ/m³", "449 µJ", "50%");
    slide(c, "Radius of the ball", 20);
    seeing(c, "225 µJ");
  });
  it("timer", () => {
    const { container: c } = mount(CapacitorTimerScene, VIEWS[2]);
    seeing(c, "2.00 s", "1.99 s");
    const mark = Array.from(c.querySelectorAll("input")).at(-1)!;
    fireEvent.change(mark, { target: { value: "50" } });
    seeing(c, "1.39 s");
  });
});
