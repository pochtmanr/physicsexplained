import { describe, it, expect } from "vitest";
import {
  firstLaw,
  heatFrom,
  workFrom,
  PROCESS_PRESETS,
  violatesFirstLaw,
} from "@/lib/physics/thermodynamics/first-law";

describe("ΔU = Q − W", () => {
  it("engine: heat in, work out", () => {
    const a = firstLaw(1000, 600);
    expect(a.deltaU).toBe(400);
  });
  it("inverts to recover Q and W", () => {
    expect(heatFrom(400, 600)).toBe(1000); // Q = ΔU + W
    expect(workFrom(400, 1000)).toBe(600); // W = Q − ΔU
  });
});

describe("ready-made processes", () => {
  const change = (p: keyof typeof PROCESS_PRESETS) => firstLaw(PROCESS_PRESETS[p].Q, PROCESS_PRESETS[p].W).deltaU;
  it("heating puts all the heat into internal energy", () => expect(change("heating")).toBe(800));
  it("expansion spends part of the heat as work", () => expect(change("expansion")).toBe(400));
  it("stirring raises U with no heat, and W is negative", () => {
    expect(PROCESS_PRESETS.stirring.W).toBe(-600);
    expect(change("stirring")).toBe(600);
  });
  it("a cycle leaves U where it was", () => expect(change("cycle")).toBe(0));
});

describe("claims about a complete cycle", () => {
  it("forbids more work than heat", () => expect(violatesFirstLaw(500, 600)).toBe(true));
  it("forbids energy that vanishes, too", () => expect(violatesFirstLaw(600, 400)).toBe(true));
  it("allows work equal to the net heat", () => expect(violatesFirstLaw(600, 600)).toBe(false));
});
