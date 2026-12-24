// The figures of Galilean relativity: canvas labels stay inside the drawing and clear of one another at
// every size, choice and end of a slider, and the numbers quoted in the guides are the ones shown.
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { GalileanBoatScene } from "@/components/physics/galilean-relativity/galilean-boat-scene";
import { InertialFramesScene } from "@/components/physics/galilean-relativity/inertial-frames-scene";
import { MaxwellNotGalileanScene } from "@/components/physics/galilean-relativity/maxwell-not-galilean-scene";
import { ShipCabinDropScene } from "@/components/physics/galilean-relativity/ship-cabin-drop-scene";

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

function problems(width: number): string[] {
  const out: string[] = [];
  boxes.forEach((a, i) => {
    if (a.x0 < -0.5 || a.x1 > width + 0.5 || a.y0 < 0) out.push(`outside: ${a.text}`);
    for (const b of boxes.slice(i + 1)) {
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

const SCENES = { ShipCabinDropScene, InertialFramesScene, GalileanBoatScene, MaxwellNotGalileanScene };

function mount(Scene: () => React.ReactElement, { width, view }: (typeof VIEWS)[number]) {
  boxWidth = width;
  return render(
    <NextIntlClientProvider locale="en" messages={{ scenes }}>
      <SceneViewContext.Provider value={view}><Scene /></SceneViewContext.Provider>
    </NextIntlClientProvider>,
  );
}

/** The time bar comes first, then the scene's own sliders. */
const sliders = (root: HTMLElement) => Array.from(root.querySelectorAll<HTMLInputElement>("input[type=range]"));
const set = (input: HTMLInputElement, value: number | string) =>
  act(() => { fireEvent.change(input, { target: { value: String(value) } }); });
const readouts = (root: HTMLElement) => Array.from(root.querySelectorAll("dd")).map((d) => d.textContent);

describe.each(Object.entries(SCENES))("%s", (_name, Scene) => {
  it.each(VIEWS)("keeps its labels apart: $name", (view) => {
    const { container } = mount(Scene, view);
    const found = new Set<string>();
    const modes = Array.from(container.querySelectorAll<HTMLButtonElement>("button[aria-pressed]")).filter((b) => b.textContent);
    for (const mode of modes.length ? modes : [null]) {
      if (mode) fireEvent.click(mode);
      const [time, ...own] = sliders(container);
      const ends = (s: HTMLInputElement) => [s.min, String((Number(s.min) + Number(s.max)) / 2), s.max];
      for (const a of own[0] ? ends(own[0]) : ["0"]) {
        for (const b of own[1] ? ends(own[1]) : ["0"]) {
          if (own[0]) set(own[0], a);
          if (own[1]) set(own[1], b);
          for (const part of [0, 0.25, 0.5, 1]) {
            set(time, Number(time.max) * part);
            expect(boxes.length).toBeGreaterThan(1);
            for (const p of problems(view.width)) found.add(`${p} (${a}, ${b}, t ${part})`);
          }
        }
      }
    }
    expect([...found]).toEqual([]);
  });
});

describe("the numbers the guides quote", () => {
  const inline = VIEWS[2];

  it("a drop on a ship", () => {
    const { container } = mount(ShipCabinDropScene, inline);
    expect(readouts(container)).toEqual(["0.64 s", "0.00 m", "2.55 m", "2.55 m", "0.0°"]);
    const [, speed, acceleration] = sliders(container);
    set(speed, 6);
    expect(readouts(container)[2]).toBe("3.83 m");
    set(acceleration, 1);
    expect(readouts(container)).toEqual(["0.64 s", "0.20 m", "3.83 m", "4.04 m", "5.8°"]);
    expect(container.textContent).toContain("towards the stern");
    set(acceleration, -3);
    expect(readouts(container)[1]).toBe("0.61 m");
    expect(container.textContent).toContain("towards the bow");
    set(speed, 0);
    expect(readouts(container)[3]).toBe("−0.61 m");
  });

  it("a boat on a river", () => {
    const { container } = mount(GalileanBoatScene, inline);
    const [time, boat] = sliders(container);
    set(time, time.max);
    expect(readouts(container)).toEqual(["8.0 m/s", "24.0 m", "15.0 m"]);
    set(boat, -5);
    expect(readouts(container)).toEqual(["−2.0 m/s", "−6.0 m", "−15.0 m"]);
    set(boat, -3);
    expect(readouts(container)[0]).toBe("0.0 m/s");
  });

  it("two pulses", () => {
    const { container, getByText } = mount(MaxwellNotGalileanScene, inline);
    const plain = () => readouts(container).map((r) => r!.replace(/\u202f/g, " "));
    expect(plain()).toEqual(["149 896 km/s", "449 689 km/s", "299 792 km/s"]);
    set(sliders(container)[1], 0.9);
    expect(plain()[0]).toBe("29 979 km/s");
    fireEvent.click(getByText("sound in air"));
    expect(plain()).toEqual(["34 m/s", "652 m/s", "34 m/s, 652 m/s"]);
  });

  it("three pendulums", () => {
    const { container } = mount(InertialFramesScene, inline);
    expect(readouts(container)).toEqual(["20.0°", "2.01 s", "0.0 / 0.0 / 0.0 m"]);
  });
});
