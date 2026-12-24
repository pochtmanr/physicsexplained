import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentType } from "react";
import scenes from "@/messages/en/scenes.json";
import { SceneViewContext } from "@/components/physics/_shared";
import { ChargeSuperpositionScene } from "@/components/physics/charge-superposition-scene";
import { DipoleFieldScene } from "@/components/physics/dipole-field-scene";
import { TorsionBalanceScene } from "@/components/physics/torsion-balance-scene";
import { TwoChargeForceScene } from "@/components/physics/two-charge-force-scene";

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
  ["TorsionBalanceScene", TorsionBalanceScene],
  ["TwoChargeForceScene", TwoChargeForceScene],
  ["ChargeSuperpositionScene", ChargeSuperpositionScene],
  ["DipoleFieldScene", DipoleFieldScene],
] as const)("%s", (_name, Scene) => {
  it("draws finite numbers with every string present, at both ends of its sliders", () => {
    show(Scene);
    for (const slider of screen.queryAllByRole("slider")) {
      for (const end of ["min", "max"]) {
        fireEvent.change(slider, { target: { value: slider.getAttribute(end) } });
      }
    }
    cleanup();
    show(Scene, 1.5);
    expect(calls.length).toBeGreaterThan(20);
    expect(missing).toEqual([]);
  });
});

describe("TorsionBalanceScene", () => {
  it("steps through Coulomb's trials beside his readings", () => {
    const { container } = show(TorsionBalanceScene);
    const values = () => [...container.querySelectorAll("dd")].map((d) => d.textContent);
    expect(values().slice(0, 3)).toEqual(["36.0°", "36.0°", "36°"]);
    fireEvent.click(screen.getByRole("button", { name: "2: 126°" }));
    expect(values().slice(0, 3)).toEqual(["18.1°", "144.1°", "18°"]);
    fireEvent.click(screen.getByRole("button", { name: "3: 567°" }));
    expect(values().slice(0, 3)).toEqual(["9.1°", "576.1°", "8.5°"]);
    expect(values()[5]).toBe("0.28 nC");
    fireEvent.change(screen.getByRole("slider"), { target: { value: "200" } });
    expect(values()[2]).toBe("—");
    expect(texts).toContain("α");
  });
});
