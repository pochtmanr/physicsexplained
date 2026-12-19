import { describe, expect, it } from "vitest";
import { LAMPS } from "./lines";
import { labMetal, photocellReadings } from "./physics";
import {
  PHOTOCELL_PRESETS,
  PRESET_IDS_BY_MODE,
  SPECTRUM_PRESETS,
  activePreset,
  presetPatch,
} from "./presets";
import { MODE_IDS, quantumLightLabSchema } from "./schema";

describe("presets", () => {
  it("are valid bench states and are recognised as current once applied", () => {
    for (const mode of MODE_IDS) {
      for (const id of PRESET_IDS_BY_MODE[mode]) {
        const state = quantumLightLabSchema.parse({ mode, ...presetPatch(mode, id) });
        expect(activePreset(state)).toBe(id);
      }
    }
  });

  it("stops matching once a control moves", () => {
    const state = quantumLightLabSchema.parse({ mode: "blackbody", ...presetPatch("blackbody", "sun") });
    expect(activePreset({ ...state, temperature: 5800 })).toBeNull();
  });

  it("tell the photoelectric story they claim", () => {
    const run = (id: keyof typeof PHOTOCELL_PRESETS) => {
      const p = PHOTOCELL_PRESETS[id];
      return photocellReadings(p.wavelength, p.intensity, labMetal(p.metal), p.voltage);
    };
    expect(run("redSodium").aboveThreshold).toBe(false);
    expect(run("violetSodium").stoppingV).toBeCloseTo(0.31, 1);
    expect(run("hallwachs").stoppingV).toBeCloseTo(1.25, 1);
    // Millikan's point sits just short of the stopping voltage, so a little current still flows.
    const millikan = run("millikan");
    expect(millikan.stoppingV).toBeGreaterThan(0.6);
    expect(millikan.currentA).toBeGreaterThan(0);
  });

  it("select a real line of their lamp", () => {
    for (const p of Object.values(SPECTRUM_PRESETS)) {
      expect(LAMPS[p.lamp].lines.some((l) => l.nm === p.lineNm)).toBe(true);
    }
  });
});
