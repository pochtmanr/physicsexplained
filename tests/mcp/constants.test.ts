import { describe, expect, it } from "vitest";
import { constantLine, CONSTANTS, findConstants } from "@/lib/mcp/constants";
import * as SI from "@/lib/physics/constants";

describe("the constants registry", () => {
  it("has unique ids and values that match the digits printed", () => {
    expect(new Set(CONSTANTS.map((k) => k.id)).size).toBe(CONSTANTS.length);
    for (const k of CONSTANTS) {
      // "6.674 30 e-11" → 6.67430e-11; "..." marks an exact value cut short.
      const printed = Number(k.printed.replace(/\.\.\./, "").replace(/\s+/g, ""));
      const tolerance = k.printed.includes("...") ? 1e-9 : 1e-12;
      expect(Math.abs(printed - k.value) / Math.abs(k.value), k.id).toBeLessThan(tolerance);
    }
  });

  it("agrees with the constants the figures use", () => {
    const value = (id: string) => CONSTANTS.find((k) => k.id === id)?.value;
    expect(value("speed-of-light")).toBe(SI.SPEED_OF_LIGHT);
    expect(value("gravitational-constant")).toBe(SI.G_SI);
    expect(value("standard-gravity")).toBe(SI.g_SI);
    expect(value("vacuum-permittivity")).toBe(SI.EPSILON_0);
    expect(value("vacuum-permeability")).toBe(SI.MU_0);
    expect(value("elementary-charge")).toBe(SI.ELEMENTARY_CHARGE);
    expect(value("fine-structure-constant")).toBe(SI.ALPHA_FINE);
    expect(value("planck-constant")).toBe(SI.PLANCK_CONSTANT);
    expect(value("electron-mass")).toBe(SI.ELECTRON_MASS);
    expect(value("proton-mass")).toBe(SI.PROTON_MASS);
    expect(value("boltzmann-constant")).toBe(SI.BOLTZMANN_CONSTANT);
    expect(value("rydberg-constant")).toBe(SI.RYDBERG_CONSTANT);
    expect(value("bohr-radius")).toBe(SI.BOHR_RADIUS);
    expect(value("bohr-magneton")).toBe(SI.BOHR_MAGNETON);
    expect(value("atomic-mass-constant")).toBe(SI.ATOMIC_MASS_UNIT);
    expect(value("stefan-boltzmann-constant")).toBe(SI.STEFAN_BOLTZMANN);
    expect(value("wien-displacement-constant")).toBe(SI.WIEN_DISPLACEMENT);
    expect(value("reduced-planck-constant")).toBe(SI.H_BAR);
  });
});

describe("findConstants", () => {
  it("finds by name, alias, id and symbol", () => {
    expect(findConstants("Planck constant")[0].id).toBe("planck-constant");
    expect(findConstants("epsilon_0")[0].id).toBe("vacuum-permittivity");
    expect(findConstants("electron-mass")[0].id).toBe("electron-mass");
    expect(findConstants("hbar")[0].id).toBe("reduced-planck-constant");
    expect(findConstants("\\mu_0")[0].id).toBe("vacuum-permeability");
  });

  it("tells G from g by case, and returns both for words that fit both", () => {
    expect(findConstants("G").map((k) => k.id)).toEqual(["gravitational-constant"]);
    expect(findConstants("mass").length).toBeGreaterThan(3);
    expect(findConstants("zzz")).toEqual([]);
  });

  it("prints exactness or the uncertainty", () => {
    expect(constantLine(findConstants("speed of light")[0])).toContain("299 792 458 m/s (exact");
    expect(constantLine(findConstants("G")[0])).toContain("standard uncertainty 0.000 15 e-11");
  });
});
