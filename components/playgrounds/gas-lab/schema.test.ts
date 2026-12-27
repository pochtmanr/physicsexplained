import { describe, expect, it } from "vitest";
import { decodeState, encodeState } from "@/app/[locale]/play/_components/encode-state";
import { buildCycle, CYCLE_IDS } from "./physics";
import { LIMITS, gasLabSchema, goesOn, normaliseState, ratioMax, sameSetup } from "./schema";

describe("gasLabSchema", () => {
  it("rejects values outside the ranges", () => {
    for (const bad of [{ count: 9 }, { count: 20.5 }, { temperature: 0 }, { volume: 0.1 }, { pistonSpeed: 0 }, { tHot: 3000 }, { ratio: 1 }, { gas: "xenon" }, { cycle: "diesel" }]) {
      expect(gasLabSchema.safeParse(bad).success).toBe(false);
    }
  });

  it("survives the trip through a shared link", () => {
    const state = gasLabSchema.parse({ mode: "cycle", cycle: "otto", working: "diatomic", tHot: 2000, tCold: 293, ratio: 6, amount: 0.00985, partition: "sort", pace: "fast" });
    expect(decodeState(encodeState(state, gasLabSchema, "blob"), gasLabSchema, "blob")).toEqual(state);
  });

  it("opens at the defaults when a link is broken", () => {
    const open = (s: string) => decodeState(new URLSearchParams({ s }), gasLabSchema, "blob");
    for (const bad of ["%%%", "e30x", Buffer.from(JSON.stringify({ count: null })).toString("base64url")]) expect(open(bad)).toEqual(gasLabSchema.parse({}));
  });

  it("keeps the box and the loops possible", () => {
    const at = (change: object) => normaliseState(gasLabSchema.parse(change));
    expect(at({ gas: "argon", start: "apart" }).start).toBe("all");
    expect(at({ partition: "in", volume: 0.5 }).volume).toBe(1);
    // Every corner of the sliders gives a loop that runs clockwise.
    for (const cycle of CYCLE_IDS)
      for (const working of ["monatomic", "diatomic"] as const)
        for (const tHot of [...LIMITS.tHot, 600])
          for (const tCold of [...LIMITS.tCold, 300])
            for (const ratio of LIMITS.ratio) {
              const state = at({ mode: "cycle", cycle, working, tHot, tCold, ratio });
              expect(gasLabSchema.safeParse(state).success).toBe(true);
              expect(state.tHot).toBeGreaterThan(state.tCold);
              expect(state.ratio).toBeLessThanOrEqual(ratioMax(state));
              expect(buildCycle(state).sum.W).toBeGreaterThan(0);
              expect(normaliseState(state)).toEqual(state);
            }
  });

  it("knows what starts a new run", () => {
    const state = gasLabSchema.parse({});
    expect(goesOn(state, { ...state, volume: 0.5 })).toBe(true);
    expect(goesOn(state, { ...state, partition: "in", walls: "bath" })).toBe(true);
    expect(goesOn(state, { ...state, temperature: 400 })).toBe(false);
    expect(goesOn(state, { ...state, temperature: 400, walls: "bath" })).toBe(true);
    expect(goesOn(state, { ...state, count: 81 })).toBe(false);
    expect(sameSetup(state, { ...state, pace: "slow", tHot: 900 })).toBe(true);
  });
});
