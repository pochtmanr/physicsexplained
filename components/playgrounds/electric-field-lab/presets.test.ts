import { describe, expect, it } from "vitest";
import { SCALE, readProbe, runAt, simulate, sourcesOf, speedFrom, type ProbeReading } from "./physics";
import { PRESETS, PRESET_IDS, activePreset, type PresetId } from "./presets";
import { electricFieldLabSchema, normaliseState } from "./schema";

const load = (id: PresetId, change = {}) => {
  const state = normaliseState(electricFieldLabSchema.parse({ ...PRESETS[id], ...change }));
  const scale = SCALE[state.scale];
  return { state, scale, sources: sourcesOf(state.charges, state.plane, scale.ball) };
};
const probes = (id: PresetId): ProbeReading[] => {
  const { state, scale, sources } = load(id);
  return [state.a, state.b].map((at) => readProbe(sources, scale, at, state.test)!);
};
const fly = (id: PresetId, change = {}) => {
  const { state, scale, sources } = load(id, change);
  const run = simulate(sources, scale, state);
  return { run, first: runAt(run, sources, scale, 0), last: runAt(run, sources, scale, run.duration) };
};

describe("presets", () => {
  it("are states the lab can be in, and are recognised as current", () => {
    for (const id of [...PRESET_IDS.charges, ...PRESET_IDS.path]) {
      expect(load(id).state).toMatchObject(PRESETS[id]);
      expect(activePreset(load(id).state)).toBe(id);
    }
  });

  it("open the lab on the dipole", () => {
    const state = electricFieldLabSchema.parse({});
    expect(activePreset(state)).toBe("dipole");
    expect(activePreset({ ...state, charges: state.charges.slice(1) })).toBeNull();
    expect(activePreset({ ...state, map: true, step: "fine" })).toBe("dipole");
  });

  it("give the figures the stories quote", () => {
    const [d] = probes("dipole");
    expect([d.E / 1e3, d.V].map((v) => Number(v.toFixed(1)))).toEqual([12.9, 0]);
    const [near, far] = probes("one");
    expect([near.V, far.V].map(Math.round)).toEqual([899, 449]);
    expect(near.E / 1e3).toBeCloseTo(30.0, 1);
    expect(far.E / 1e3).toBeCloseTo(7.49, 2);
    const [middle] = probes("equal");
    expect(middle.E).toBeCloseTo(0, 6);
    expect(middle.V / 1e3).toBeCloseTo(1.8, 2);
    const [centre, side] = probes("quadrupole");
    for (const v of [centre.E, centre.V, side.V]) expect(v).toBeCloseTo(0, 6);
    for (const r of probes("plates")) expect(r.E / 1e3).toBeCloseTo(100.4, 1);
  });

  it("send the electron through 15.2 kV/m at 2.80 × 10⁷ m/s, under a tenth of c", () => {
    const { sources, scale } = load("deflection");
    expect(readProbe(sources, scale, { x: 0, y: 0 }, 1)!.E / 1e3).toBeCloseTo(15.2, 1);
    expect(speedFrom("electron", 2229) / 1e7).toBeCloseTo(2.8, 2);
    const { run, last } = fly("deflection");
    expect(run.end).toBe("edge");
    expect(run.topShare).toBeLessThan(0.1);
    // Towards the positive row.
    expect(last.y).toBeGreaterThan(1);
  });

  it("send the alpha particle of 7.7 MeV to 29.6 fm from gold and back", () => {
    const { run, first } = fly("alpha");
    const MeV = 1.602176634e-13;
    expect(first.total / MeV).toBeCloseTo(7.7, 2);
    expect(first.potential / MeV).toBeCloseTo(2.28, 2);
    expect(run.closest!.distance * 1e15).toBeCloseTo(29.6, 1);
    // Aimed 10 fm aside it turns through 120°.
    const aside = fly("alpha", { start: { x: -10, y: 1 } }).last;
    expect((Math.atan2(aside.vy, aside.vx) * 180) / Math.PI).toBeCloseTo(120, 0);
  });

  it("let the opening proton swing to and fro without reaching a charge", () => {
    const { run } = fly("dipole", { mode: "path" });
    expect(run.end).toBe("long");
    let turns = 0;
    for (let i = 1; i < run.nodes.length; i++) if (run.nodes[i].vx * run.nodes[i - 1].vx < 0) turns++;
    expect(turns).toBeGreaterThan(4);
  });
});
