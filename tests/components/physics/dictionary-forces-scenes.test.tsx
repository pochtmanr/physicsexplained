import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";
import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { CollisionLawsScene } from "@/components/physics/dictionary-motion/collision-laws-scene";
import { ForceLawsScene } from "@/components/physics/dictionary-motion/force-laws-scene";
import { InertialBalanceScene } from "@/components/physics/dictionary-motion/inertial-balance-scene";
import { NormalForceScene } from "@/components/physics/dictionary-motion/normal-force-scene";
import { TwoSlopesScene } from "@/components/physics/dictionary-motion/two-slopes-scene";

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

describe.each([
  ["ForceLawsScene", ForceLawsScene],
  ["NormalForceScene", NormalForceScene],
  ["InertialBalanceScene", InertialBalanceScene],
  ["TwoSlopesScene", TwoSlopesScene],
  ["CollisionLawsScene", CollisionLawsScene],
] as const)("%s", (_name, Scene) => {
  it.each([1, 1.5])("draws finite numbers at both ends of every slider, at scale %s", (scale) => {
    show(Scene, scale);
    const names = screen.getAllByRole("button").map((b) => b.textContent).filter((text) => text !== "");
    for (const name of names.length > 0 ? names : [null]) {
      if (name) fireEvent.click(screen.getByRole("button", { name }));
      for (const slider of screen.getAllByRole<HTMLInputElement>("slider"))
        for (const value of [slider.min, slider.max]) fireEvent.change(slider, { target: { value } });
    }
    expect(calls).toContain("stroke");
    expect(texts.some((text) => /NaN|undefined|scenes\./.test(text))).toBe(false);
    expect(document.body.textContent).not.toMatch(/NaN|-0\.00|scenes\./);
    expect(missing).toEqual([]);
  });
});
