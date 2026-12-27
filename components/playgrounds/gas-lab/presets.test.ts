import { describe, expect, it } from "vitest";
import { GasBox, LEAD, SPREAD } from "./gas-box";
import { buildCycle, cycleReadings } from "./physics";
import { PRESETS, PRESET_IDS, activePreset, type PresetId } from "./presets";
import { gasLabSchema, normaliseState } from "./schema";

const load = (id: PresetId) => normaliseState(gasLabSchema.parse(PRESETS[id]));
const loop = (id: PresetId) => {
  const cycle = buildCycle(load(id));
  return { cycle, r: cycleReadings(load(id), cycle) };
};

describe("presets", () => {
  it("are states the lab can be in, and are recognised as current", () => {
    for (const id of [...PRESET_IDS.molecules, ...PRESET_IDS.cycle]) {
      expect(load(id)).toMatchObject(PRESETS[id]);
      expect(activePreset(load(id))).toBe(id);
    }
  });

  it("are the defaults of the two benches", () => {
    const state = gasLabSchema.parse({});
    expect(activePreset(state)).toBe("free");
    expect(activePreset({ ...state, mode: "cycle" })).toBe("carnot");
  });

  it("stop matching once a control moves, but not when the view does", () => {
    expect(activePreset({ ...load("otto"), ratio: 7 })).toBeNull();
    expect(activePreset({ ...load("free"), graph: "pressure", pace: "slow" })).toBe("free");
  });

  it("give the figures the stories quote: the loops", () => {
    const carnot = loop("carnot").r;
    expect(carnot.heatIn).toBeCloseTo(1000, -1);
    expect(carnot.work).toBeCloseTo(500, 0);
    expect(carnot.efficiency).toBeCloseTo(0.5, 12);

    // OpenStax, example 3.7: 240 to 40 cm³, 1.23 MPa and 600 K.
    const otto = loop("otto");
    const [squeezed] = otto.cycle.legs;
    expect(squeezed.from.V * 1e6).toBeCloseTo(240, 0);
    expect(squeezed.to.V * 1e6).toBeCloseTo(40, 0);
    expect(squeezed.to.T).toBeCloseTo(600, 0);
    expect(squeezed.to.P / 1e6).toBeCloseTo(1.23, 2);
    expect(squeezed.W).toBeCloseTo(-63, 0);
    expect(otto.r.efficiency).toBeCloseTo(0.51, 2);

    // OpenStax, example 4.6: 2.3, −1.2, −1.8 and 1.2 J; ΔS 0.0057 and 0.0035 J/K.
    const stirling = loop("stirling");
    expect(stirling.cycle.legs.map((leg) => Number(leg.Q.toFixed(1)))).toEqual([2.3, -1.2, -1.8, 1.2]);
    expect(stirling.cycle.legs[0].dS).toBeCloseTo(0.0058, 4);
    expect(stirling.cycle.legs[1].dS).toBeCloseTo(-0.0035, 4);
    expect(stirling.r.work).toBeCloseTo(0.58, 2);
    expect(stirling.r.heatIn).toBeCloseTo(3.59, 2);
    expect(stirling.r.efficiency).toBeCloseTo(0.16, 2);
    expect(stirling.r.limit).toBeCloseTo(0.25, 2);

    const fridge = loop("fridge").r;
    expect(fridge.cop).toBeCloseTo(5.93, 2);
    expect(fridge.cop).toBeCloseTo(fridge.copLimit, 9);
  });

  it("give the figures the stories quote: the discs", () => {
    const run = (id: PresetId, until: number) => {
      const box = new GasBox(load(id));
      box.advance(until);
      return box;
    };
    expect(run("free", 400).temperature()).toBeCloseTo(300, 8);
    expect(run("loschmidt", LEAD + 2 * SPREAD).inA()[0]).toBe(80);
    const pump = run("pump", LEAD + (0.6875 * 24 * 1000) / 50 + 1);
    expect(pump.length).toBeCloseTo(7.5, 9);
    expect(Math.abs(pump.temperature() - 1200)).toBeLessThan(30);
    expect(295 * 3.2 ** 0.4).toBeCloseTo(470, 0);
    // Helium is through the whole box sooner than argon.
    const mix = run("mixing", 30);
    expect(1 - mix.inA()[1] / 40).toBeLessThan(0.75);
    expect(mix.inA()[0] / 40).toBeGreaterThan(0.75);
  });
});
