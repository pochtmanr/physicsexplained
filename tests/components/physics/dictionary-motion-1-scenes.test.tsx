// Mounts the scenes of lib/content/classical-mechanics/dictionary-motion-1.ts at a
// phone and a desktop width, draws them on a stubbed canvas and checks that every
// coordinate is a number, that no label covers another and that no string is missing.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import katex from "katex";
import type { ComponentType } from "react";
import scenes from "@/messages/en/scenes.json";
import { guides } from "@/lib/content/classical-mechanics/dictionary-motion-1";
import { BrakingGraphsScene } from "@/components/physics/dictionary-motion/braking-graphs-scene";
import { DerivativeCurveScene } from "@/components/physics/dictionary-motion/derivative-curve-scene";
import { FallWorldsScene } from "@/components/physics/dictionary-motion/fall-worlds-scene";
import { GravityDepthScene } from "@/components/physics/dictionary-motion/gravity-depth-scene";
import { GravityLatitudeScene } from "@/components/physics/dictionary-motion/gravity-latitude-scene";
import { LapVelocityScene } from "@/components/physics/dictionary-motion/lap-velocity-scene";
import { RelativeVelocityScene } from "@/components/physics/dictionary-motion/relative-velocity-scene";

const SCENES: Record<string, ComponentType> = {
  LapVelocityScene,
  RelativeVelocityScene,
  DerivativeCurveScene,
  FallWorldsScene,
  GravityLatitudeScene,
  GravityDepthScene,
  BrakingGraphsScene,
};

interface Label { text: string; x: number; y: number; w: number; h: number }
let labels: Label[] = [];
let bad: string[] = [];
let sceneWidth = 640;

beforeAll(() => {
  globalThis.ResizeObserver = class {
    constructor(private readonly callback: ResizeObserverCallback) {}
    observe(target: Element) {
      const size = { width: sceneWidth, height: 400 };
      this.callback([{ target, contentRect: size } as unknown as ResizeObserverEntry], this as unknown as ResizeObserver);
    }
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
  Object.defineProperty(HTMLElement.prototype, "clientWidth", { configurable: true, get: () => sceneWidth });
  // Reduced motion: nothing plays by itself.
  window.matchMedia = ((query: string) => ({
    matches: true,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  })) as unknown as typeof window.matchMedia;
  // Monospaced canvas type: 0.6 of the font size for each character.
  let font = "12px mono";
  const size = () => Number(/([\d.]+)px/.exec(font)?.[1] ?? 12);
  const stub = new Proxy({} as Record<string, unknown>, {
    get: (_target, name) => {
      if (name === "measureText") return (text: string) => ({ width: text.length * size() * 0.6 });
      if (name === "fillText") {
        return (text: string, x: number, y: number) => {
          labels.push({ text, x, y: y - size() / 2, w: text.length * size() * 0.6, h: size() * 0.9 });
        };
      }
      // A repaint starts a new picture.
      if (name === "setTransform") return () => void (labels = []);
      return (...args: unknown[]) => {
        if (args.some((a) => typeof a === "number" && !Number.isFinite(a))) bad.push(`${String(name)}(${args.join(", ")})`);
      };
    },
    set: (_target, name, value) => {
      if (name === "font") font = String(value);
      return true;
    },
  });
  HTMLCanvasElement.prototype.getContext = (() => stub) as never;
});

let error: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  labels = [];
  bad = [];
  error = vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function overlaps(list: Label[]): string[] {
  const found: string[] = [];
  list.forEach((a, i) => {
    for (const b of list.slice(i + 1)) {
      const dx = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const dy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (dx > 1 && dy > 1) found.push(`"${a.text}" / "${b.text}"`);
    }
  });
  return found;
}

describe.each(Object.entries(SCENES))("%s", (name, Scene) => {
  it.each([340, 640])("draws at %i px, at the ends of every slider", (width) => {
    sceneWidth = width;
    const { container } = render(
      <NextIntlClientProvider locale="en" messages={{ scenes }} onError={(e) => bad.push(e.message)}>
        <Scene />
      </NextIntlClientProvider>,
    );
    expect(container.querySelector("canvas")).not.toBeNull();
    expect(labels.length).toBeGreaterThan(4);
    expect(overlaps(labels), "first picture").toEqual([]);
    for (const button of container.querySelectorAll<HTMLButtonElement>("button[aria-pressed]")) {
      act(() => void fireEvent.click(button));
      expect(overlaps(labels), button.textContent ?? "").toEqual([]);
    }
    for (const slider of container.querySelectorAll<HTMLInputElement>("input[type=range]")) {
      for (const value of [slider.min, slider.max]) {
        act(() => void fireEvent.change(slider, { target: { value } }));
        expect(overlaps(labels), `${slider.getAttribute("aria-label")} = ${value}`).toEqual([]);
      }
    }
    expect(bad).toEqual([]);
    expect(error).not.toHaveBeenCalled();
  });

  it("has a guide with every English string and formulas that render", () => {
    const guide = guides[name];
    const text = (scenes as unknown as Record<string, { guide: {
      items: Record<string, { label: string; text: string }>;
      formulas: Record<string, string>;
      try: Record<string, string>;
      limits: string;
    } }>)[guide.namespace].guide;
    const keys = [...new Set([...guide.readouts, ...guide.controls].map((item) => item.key))];
    expect(Object.keys(text.items).sort()).toEqual(keys.sort());
    expect(Object.keys(text.formulas).sort()).toEqual(guide.formulas.map((f) => f.key).sort());
    expect(Object.keys(text.try)).toHaveLength(guide.trySteps);
    expect(text.limits).toBeTruthy();
    for (const { tex } of guide.formulas) katex.renderToString(tex, { throwOnError: true });
  });
});
