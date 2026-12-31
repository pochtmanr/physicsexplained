import { describe, expect, it } from "vitest";
import { decodeState, encodeState } from "@/app/[locale]/play/_components/encode-state";
import { RANGE, SUBSTANCE_IDS, heat } from "./heating";
import { LIMITS, goesOn, normaliseState, phaseLabSchema } from "./schema";

describe("phaseLabSchema", () => {
  it("rejects values outside the ranges", () => {
    for (const bad of [{ pressure: 1 }, { pressure: 1e9 }, { altitude: 20000 }, { temperature: 0 }, { field: 2 }, { size: "50" }, { substance: "iron" }])
      expect(phaseLabSchema.safeParse(bad).success).toBe(false);
  });

  it("survives the trip through a shared link", () => {
    const state = phaseLabSchema.parse({ mode: "magnet", size: "128", start: "up", temperature: 2.269, field: -0.25, substance: "co2", by: "pressure", pressure: 6e6 });
    expect(decodeState(encodeState(state, phaseLabSchema, "blob"), phaseLabSchema, "blob")).toEqual(state);
  });

  it("starts every run as a solid", () => {
    for (const substance of SUBSTANCE_IDS)
      for (const pressure of LIMITS.pressure) {
        const state = normaliseState(phaseLabSchema.parse({ substance, by: "pressure", pressure }));
        expect(phaseLabSchema.safeParse(state).success).toBe(true);
        expect(state.pressure).toBeGreaterThanOrEqual(RANGE[substance].minPa);
        expect(heat(substance, state.pressure).legs[0].T1).toBeGreaterThan(RANGE[substance].from + 5);
      }
  });

  it("knows what starts a new run", () => {
    const state = phaseLabSchema.parse({});
    expect(goesOn(state, { ...state, temperature: 3, field: 0.5 })).toBe(true);
    expect(goesOn(state, { ...state, size: "16" })).toBe(false);
    expect(goesOn(state, { ...state, start: "up" })).toBe(false);
  });
});
