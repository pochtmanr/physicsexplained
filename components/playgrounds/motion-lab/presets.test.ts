import { describe, expect, it } from "vitest";
import { launchReadings, simulateLaunch, slideOf, slideReadings } from "./physics";
import { PRESETS, PRESET_IDS, activePreset, type PresetId } from "./presets";
import { motionLabSchema, normaliseState } from "./schema";

const load = (id: PresetId) => normaliseState(motionLabSchema.parse(PRESETS[id]));
const thrown = (id: PresetId, change = {}) => {
  const state = { ...load(id), ...change };
  return launchReadings(state, simulateLaunch(state));
};

describe("presets", () => {
  it("are states the lab can be in, and are recognised as current", () => {
    for (const id of [...PRESET_IDS.launch, ...PRESET_IDS.turntable]) {
      expect(load(id)).toMatchObject(PRESETS[id]);
      expect(activePreset(load(id))).toBe(id);
    }
  });

  it("are the defaults of the two benches", () => {
    const state = motionLabSchema.parse({});
    expect(activePreset(state)).toBe("baseball");
    expect(activePreset({ ...state, mode: "turntable" })).toBe("carousel");
  });

  it("stop matching once a control moves, but not when the pace does", () => {
    expect(activePreset({ ...load("shot"), angle: 41 })).toBeNull();
    expect(activePreset({ ...load("shot"), pace: "0.5" })).toBe("shot");
  });

  it("agree with their sources", () => {
    // Hammer: √(2 · 1.6 / 1.62) = 1.405 s.
    expect(thrown("apollo").time).toBeCloseTo(1.405, 3);
    // OpenStax: 44 m/s.
    expect(thrown("skydiver").terminal).toBeCloseTo(44, 0);
    // Lenz and Rappl compute 21.61 m for this throw; 21.17 m was measured.
    expect(Math.abs(thrown("shot").range - 21.61)).toBeLessThan(0.05);
    // Nathan: 336 ft (102 m) without spin.
    expect(Math.abs(thrown("baseball").range - 102.4)).toBeLessThan(10);
  });

  it("spin the centrifuge at 9.38 rpm for 1.25 G in all", () => {
    const state = load("centrifuge");
    expect((state.spin * 60) / (2 * Math.PI)).toBeCloseTo(9.38, 1);
    const { startCentrifugal } = slideReadings(state, slideOf(state));
    expect(Math.hypot(1, startCentrifugal / 9.80665)).toBeCloseTo(1.25, 2);
  });

  it("keep the merry-go-round's rim at 13 ft/s", () => {
    const state = load("carousel");
    expect(slideReadings(state, slideOf(state)).rimSpeed).toBeCloseTo(13 * 0.3048, 2);
  });

  it("give the figures the stories quote", () => {
    expect(thrown("baseball").range).toBeCloseTo(105.54, 1);
    expect(thrown("baseball", { air: "none" }).range).toBeCloseTo(176.5, 1);
    expect(thrown("shot").range).toBeCloseTo(21.59, 2);
    expect(thrown("shot", { air: "none" }).range - thrown("shot").range).toBeCloseTo(0.15, 2);
    expect(thrown("skydiver", { air: "none" }).impactSpeed).toBeCloseTo(140, 0);
    expect(thrown("apollo", { mass: 0.003 }).time).toBe(thrown("apollo").time);
    // Nearest the ball comes to the axis of the merry-go-round, seen from outside.
    const { from, velocity } = slideOf(load("carousel"));
    expect((from.x * velocity.y) / Math.hypot(velocity.x, velocity.y)).toBeCloseTo(0.56, 2);
    const cab = slideReadings(load("centrifuge"), slideOf(load("centrifuge")));
    expect(cab.startCentrifugal).toBeCloseTo(7.35, 2);
    expect(cab.startCoriolis).toBeGreaterThan(cab.startCentrifugal);
  });
});
