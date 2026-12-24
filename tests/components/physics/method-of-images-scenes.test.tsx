import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";
import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { ImageChargePlaneScene } from "@/components/physics/image-charge-plane-scene";
import { ImageChargeSphereScene } from "@/components/physics/image-charge-sphere-scene";
import { ImageEnergyScene } from "@/components/physics/image-energy-scene";
import { InducedChargeScene } from "@/components/physics/induced-charge-scene";

/** A canvas context that records its calls and rejects any number that is not finite. */
const calls: string[] = [];
const texts: string[] = [];
const context = new Proxy({} as Record<string, unknown>, {
  get(target, name: string) {
    if (name in target) return target[name];
    if (name === "measureText") return (s: string) => ({ width: s.length * 7, actualBoundingBoxAscent: 9, actualBoundingBoxDescent: 3 });
    return (...args: unknown[]) => {
      calls.push(name);
      if (name === "fillText") texts.push(String(args[0]));
      for (const a of args.flat()) if (typeof a === "number" && !Number.isFinite(a)) throw new Error(`${name}: ${args}`);
    };
  },
  set(target, name: string, value) {
    target[name] = value;
    return true;
  },
});

const missing: string[] = [];
const show = (Scene: ComponentType, scale = 1) =>
  render(
    <NextIntlClientProvider locale="en" messages={{ scenes }} onError={(e) => missing.push(e.message)}>
      <SceneViewContext.Provider value={{ expanded: false, availableHeight: null, scale }}>
        <Scene />
      </SceneViewContext.Provider>
    </NextIntlClientProvider>,
  );

beforeEach(() => {
  calls.length = texts.length = missing.length = 0;
  // Reduced motion: nothing plays by itself.
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context as never);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const text = () => document.body.textContent ?? "";
const slide = (name: string, value: number) =>
  fireEvent.change(screen.getByRole("slider", { name }), { target: { value: String(value) } });
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

describe.each([
  ["ImageChargePlaneScene", ImageChargePlaneScene],
  ["InducedChargeScene", InducedChargeScene],
  ["ImageEnergyScene", ImageEnergyScene],
  ["ImageChargeSphereScene", ImageChargeSphereScene],
] as const)("%s", (_name, Scene) => {
  it("draws finite numbers at both ends of every slider and in every mode", () => {
    show(Scene, 1.5);
    const modes = screen.queryAllByRole("button");
    for (const mode of modes.length ? modes : [null]) {
      if (mode) fireEvent.click(mode);
      for (const s of screen.getAllByRole("slider") as HTMLInputElement[]) {
        for (const v of [s.min, s.max]) fireEvent.change(s, { target: { value: v } });
      }
    }
    expect(calls.length).toBeGreaterThan(0);
    expect(texts.join()).not.toMatch(/NaN|undefined|Infinity/);
    expect(text()).not.toMatch(/NaN|undefined|Infinity/);
    expect(missing).toEqual([]);
  });
});

/** The results the "try this" steps promise. */
describe("try steps", () => {
  it("plane: 8.99 nN, then 36.0 nN at half the height", () => {
    show(ImageChargePlaneScene);
    expect(text()).toContain("8.99 nN");
    slide("Height above the plane d", 0.25);
    expect(text()).toContain("36.0 nN");
  });

  it("induced charge: 637 pC/m², 55.3%, 83.6%, and 29.3% at w = d", () => {
    show(InducedChargeScene);
    expect(text()).toContain("−637 pC/m²");
    expect(text()).toContain("55.3%");
    slide("Radius of the disc w", 3);
    expect(text()).toContain("83.6%");
    slide("Radius of the disc w", 0.5);
    expect(text()).toContain("29.3%");
  });

  it("energy: 19.0 against 30.3 µJ, 25.3 and 50.6 all the way; the electron in eV", () => {
    show(ImageEnergyScene);
    for (const s of ["19.0 µJ", "30.3 µJ", "62.5%", "25.3 µJ", "50.6 µJ"]) expect(text()).toContain(s);
    slide("Height reached z", 20);
    expect(text()).toContain("55.0%");
    press("Electron outside a metal");
    expect(text()).toContain("0.720 eV");
    slide("Starting height d", 1);
    expect(text()).toContain("0.360 eV");
  });

  it("sphere: image, pull, and the weaker pull of an insulated sphere", () => {
    show(ImageChargeSphereScene);
    for (const s of ["−0.42 q", "0.208 m", "3.81 nN"]) expect(text()).toContain(s);
    slide("Distance from the centre a", 0.6);
    for (const s of ["−0.83 q", "0.417 m", "223 nN"]) expect(text()).toContain(s);
    slide("Distance from the centre a", 1.2);
    press("Insulated, neutral");
    for (const s of ["+0.42 q", "1.21 nN"]) expect(text()).toContain(s);
  });
});
