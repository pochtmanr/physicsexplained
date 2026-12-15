import { describe, expect, it } from "vitest";
import { blackHoleSchema, DEFAULT_RATE } from "./schema";
import { PRESETS, PRESET_IDS, iscoPeriodSeconds, schwarzschildRadiusKm, secondsPerUnit } from "./presets";

describe("blackHoleSchema", () => {
  it("fills in defaults", () => {
    const state = blackHoleSchema.parse({});
    expect(state.preset).toBe("sgr-a");
    expect(state.rate).toBe(DEFAULT_RATE);
    expect(state.lensing).toBe(true);
  });

  it("rejects unknown presets and rates out of range", () => {
    expect(blackHoleSchema.safeParse({ preset: "gargantua" }).success).toBe(false);
    expect(blackHoleSchema.safeParse({ rate: 0 }).success).toBe(false);
    expect(blackHoleSchema.safeParse({ rate: 1000 }).success).toBe(false);
  });
});

describe("presets", () => {
  it("has every listed preset", () => {
    for (const id of PRESET_IDS) expect(PRESETS[id].id).toBe(id);
  });

  it("gives Sgr A* an r_s of about 0.085 AU and r_s/c of about 42 s", () => {
    const sgr = PRESETS["sgr-a"];
    expect(schwarzschildRadiusKm(sgr) / 1.496e8).toBeCloseTo(0.085, 2);
    expect(secondsPerUnit(sgr)).toBeCloseTo(42.4, 0);
    // Its innermost orbit takes about half an hour, like its observed flares.
    expect(iscoPeriodSeconds(sgr) / 60).toBeGreaterThan(30);
    expect(iscoPeriodSeconds(sgr) / 60).toBeLessThan(35);
  });

  it("makes M87* wider than Neptune's orbit", () => {
    expect(schwarzschildRadiusKm(PRESETS.m87) / 1.496e8).toBeGreaterThan(30);
  });
});
