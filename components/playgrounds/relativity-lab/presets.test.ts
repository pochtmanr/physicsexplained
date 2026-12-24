import { describe, expect, it } from "vitest";
import { EARTH_RADIUS_M, GM_EARTH_SI } from "@/lib/physics/constants";
import { gammaInFull, gammaText, speedText, timeText } from "./format";
import { C, clockReadings, framesRun } from "./physics";
import { MUON_BETA, PRESETS, PRESET_IDS, activePreset, type PresetId } from "./presets";
import { relativityLabSchema } from "./schema";

const load = (id: PresetId) => relativityLabSchema.parse(PRESETS[id]);
const behind = (id: PresetId, seconds = 86400) => (clockReadings(load(id)).lossPerDay * seconds) / 86400;

describe("presets", () => {
  it("are states the lab can be in, and are recognised as current", () => {
    for (const id of [...PRESET_IDS.frames, ...PRESET_IDS.clock]) {
      expect(activePreset(load(id))).toBe(id);
    }
    expect(activePreset(relativityLabSchema.parse({}))).toBe("train");
    expect(activePreset({ ...load("train"), theory: "galileo" })).toBeNull();
    // Its story tells the reader to choose Galileo, and must not vanish then.
    expect(activePreset({ ...load("orbit"), theory: "galileo" })).toBe("orbit");
    expect(activePreset({ ...load("muons"), rest: "b" })).toBe("muons");
  });

  it("give the figures the stories quote", () => {
    const orbit = framesRun(load("orbit")).strikes;
    expect(speedText(load("orbit").beta)).toBe("29.8 km/s");
    expect(timeText(orbit.a.train.t - orbit.b.train.t)).toBe("159 ps");
    expect(gammaText(MUON_BETA)).toBe("10.22");
    expect(gammaText(load("protons").clockBeta)).toBe("7247");
    expect((1 - load("protons").clockBeta) * C).toBeCloseTo(2.85, 2);
    expect(speedText(load("station").clockBeta)).toBe("7.66 km/s");
    expect(behind("station") * 1e6).toBeCloseTo(28.2, 1);
    expect(behind("airliner") * 1e9).toBeCloseTo(30.2, 1);
    expect(gammaInFull(load("airliner").clockBeta)).toBe("1.000\u2009000\u2009000\u2009000\u2009350".replace(/\u2009/g, gammaInFull(load("airliner").clockBeta)[5]));
  });

  it("give the Station's clock back nearly 4 µs a day through gravity", () => {
    const r = GM_EARTH_SI / 7660 ** 2;
    const gain = ((GM_EARTH_SI / C ** 2) * (1 / EARTH_RADIUS_M - 1 / r)) * 86400;
    expect(gain * 1e6).toBeCloseTo(3.7, 1);
    const halfYear = (behind("station") - gain) * 182.6;
    expect(halfYear * 1e3).toBeCloseTo(4.5, 1);
  });

  it("expect 27 muons of 568 without time dilation, to within the 2.2 µs of a mean life", () => {
    const flight = 1907 / (MUON_BETA * C);
    expect(flight * 1e6).toBeCloseTo(6.4, 1);
    expect(Math.abs(568 * Math.exp(-flight / 2.197e-6) - 27)).toBeLessThan(5);
  });
});
