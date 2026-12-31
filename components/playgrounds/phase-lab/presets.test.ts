import { describe, expect, it } from "vitest";
import { HEATS, boilingHeat, heat, pressureOf, sublimationHeat } from "./heating";
import { Magnet } from "./physics";
import { PRESETS, PRESET_IDS, activePreset, type PresetId } from "./presets";
import { normaliseState, phaseLabSchema } from "./schema";

const C = 273.15;
const load = (id: PresetId) => normaliseState(phaseLabSchema.parse(PRESETS[id]));
const warm = (id: PresetId) => heat(load(id).substance, pressureOf(load(id)));

describe("presets", () => {
  it("are states the lab can be in, and are recognised as current", () => {
    for (const id of [...PRESET_IDS.water, ...PRESET_IDS.magnet]) {
      expect(load(id)).toMatchObject(PRESETS[id]);
      expect(activePreset(load(id))).toBe(id);
    }
  });

  it("are the defaults of the two benches", () => {
    const state = phaseLabSchema.parse({});
    expect(activePreset(state)).toBe("sea");
    expect(activePreset({ ...state, mode: "magnet" })).toBe("quench");
  });

  it("stop matching once a control moves, but not when the view does", () => {
    expect(activePreset({ ...load("critical"), temperature: 2.27 })).toBeNull();
    expect(activePreset({ ...load("tiny"), pace: "slow" })).toBe("tiny");
    expect(activePreset({ ...load("everest"), pressure: 5000 })).toBe("everest");
  });

  it("give the figures the stories quote: water", () => {
    const sea = warm("sea");
    const latent = boilingHeat("water", sea.boils!);
    expect(latent / HEATS.water.fusion).toBeCloseTo(6.76, 1);
    expect(latent / (HEATS.water.liquid * 100)).toBeCloseTo(5.4, 1);
    expect(warm("everest").boils! - C).toBeCloseTo(70, 0);
    expect(warm("cooker").boils! - C).toBeCloseTo(120, 0);
    const freeze = warm("freeze").sublimates!;
    expect(freeze - C).toBeCloseTo(-13, 0);
    expect(sublimationHeat("water", freeze) / 1e6).toBeCloseTo(2.84, 1);
    expect(warm("dryice").sublimates! - C).toBeCloseTo(-78.5, 1);
    expect(warm("boiler").boils).toBeNull();
    expect(warm("boiler").legs.map((leg) => leg.kind)).toEqual(["solid", "melting", "liquid", "fluid"]);
    // The question on mountains: 1,600 m.
    expect(heat("water", pressureOf({ by: "altitude", altitude: 1600, pressure: 1 })).boils! - C).toBeCloseTo(94.65, 1);
  });

  it("give the figures the stories quote: the magnet", () => {
    const run = (id: PresetId, sweeps: number) => {
      const magnet = new Magnet(load(id));
      magnet.advance(sweeps);
      return magnet;
    };
    // One direction is left in the end.
    expect(Math.abs(run("quench", 3000).m())).toBeGreaterThan(0.95);
    expect(Math.abs(run("quench", 100).m())).toBeLessThan(0.6);
    expect(run("quench", 20).e()).toBeLessThan(-1.4);
    expect(Math.abs(run("warm", 60).m())).toBeLessThan(0.15);
    // Nothing at first, then the whole lattice.
    expect(run("reversal", 60).m()).toBeGreaterThan(0.8);
    expect(run("reversal", 600).m()).toBeLessThan(-0.9);
    // A minute at 300 sweeps a second.
    const tiny = new Magnet(load("tiny"));
    let turns = 0;
    let side = 1;
    for (let i = 0; i < 18000; i++) {
      tiny.advance(1);
      if (tiny.m() * side < -0.4) {
        side = -side;
        turns++;
      }
    }
    expect(turns).toBeGreaterThan(2);
    expect(tiny.means()!.absM).toBeGreaterThan(0.5);
  });
});
