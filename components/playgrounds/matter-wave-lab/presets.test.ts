import { describe, expect, it } from "vitest";
import { matterFringeSpacing } from "@/lib/physics/quantum/two-path";
import { normaliseState, slitSetup } from "./physics";
import { PRESETS, PRESET_IDS, activePreset, type PresetId } from "./presets";
import { matterWaveLabSchema } from "./schema";

const load = (id: PresetId) => normaliseState(matterWaveLabSchema.parse(PRESETS[id]));

describe("presets", () => {
  it("are states the bench can be in, and are recognised as current", () => {
    for (const id of PRESET_IDS) {
      const state = load(id);
      expect(state).toMatchObject(PRESETS[id]);
      expect(activePreset(state)).toBe(id);
    }
  });

  it("stop matching once a control moves, but not when the rate does", () => {
    const state = load("jonsson");
    expect(activePreset({ ...state, a: 510 })).toBeNull();
    expect(activePreset({ ...state, rate: 5 })).toBe("jonsson");
  });

  it("open the bench on Jönsson's slits", () => {
    expect(activePreset(matterWaveLabSchema.parse({}))).toBe("jonsson");
  });

  it("give the fringe spacings the papers report", () => {
    const fringe = (id: PresetId) => matterFringeSpacing(slitSetup(load(id)));
    expect(fringe("tonomura") * 1e6).toBeCloseTo(0.7, 1); // 7000 Å
    expect(fringe("carnal") * 1e6).toBeCloseTo(8, 0); // about 8 µm
    expect(Math.abs(fringe("vienna") * 1e6 - 34)).toBeLessThan(1); // 34 µm at 2.8 pm
  });
});
