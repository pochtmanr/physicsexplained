import { describe, expect, it } from "vitest";
import {
  BRITAIN_2019,
  FAULT_AT,
  GRID_NOMINAL,
  SHED_AT,
  generatorSpeed,
  gridRun,
  gridStateAt,
  initialSlope,
  lowestFrequency,
  mainsPower,
  mainsVoltage,
} from "@/lib/physics/electromagnetism/mains-frequency";

describe("the generator and the lamp", () => {
  it("gives the known synchronous speeds", () => {
    expect(generatorSpeed(50, 2)).toBe(3000);
    expect(generatorSpeed(60, 2)).toBe(3600);
    // Westinghouse 1886: 8 poles at 2000 turns a minute.
    expect(generatorSpeed(400 / 3, 8)).toBeCloseTo(2000, 9);
    // Niagara 1895: 12 poles, 25 Hz.
    expect(generatorSpeed(25, 12)).toBe(250);
  });

  it("delivers power twice per cycle, 1 on average", () => {
    expect(mainsVoltage(0.005, 50)).toBeCloseTo(1, 9);
    expect(mainsPower(0.005, 50)).toBeCloseTo(2, 9);
    expect(mainsPower(0.01, 50)).toBeCloseTo(0, 9);
    let sum = 0;
    for (let i = 0; i < 1000; i++) sum += mainsPower((i / 1000) * 0.02, 50) / 1000;
    expect(sum).toBeCloseTo(1, 6);
  });
});

describe("a grid out of balance", () => {
  const settled = (run: ReturnType<typeof gridRun>) => run[run.length - 1].frequency;

  it("stays at 50 Hz when nothing is lost", () => {
    expect(lowestFrequency(gridRun({ shortage: 0, inertia: 5, reserve: 3 }))).toBe(GRID_NOMINAL);
  });

  it("first falls at the speed set by inertia alone", () => {
    const fault = { shortage: 4, inertia: 5, reserve: 3 };
    const run = gridRun(fault);
    const drop = gridStateAt(run, FAULT_AT + 0.1).frequency - GRID_NOMINAL;
    expect(drop / 0.1).toBeCloseTo(initialSlope(fault), 1);
    expect(initialSlope(fault)).toBeCloseTo(-0.2, 9);
    expect(initialSlope({ ...fault, inertia: 2.5 })).toBeCloseTo(-0.4, 9);
  });

  it("settles below 50 Hz where reserve and slower motors fill the gap", () => {
    // 2% missing: (3 / 0.5 + 2.5) % per hertz.
    expect(settled(gridRun({ shortage: 2, inertia: 5, reserve: 3 }))).toBeCloseTo(50 - 2 / 8.5, 2);
  });

  it("falls lower with less inertia, for the same loss", () => {
    const low = (inertia: number) => lowestFrequency(gridRun({ shortage: 3, inertia, reserve: 4 }));
    expect(low(2)).toBeLessThan(low(8));
  });

  it("rises when customers are lost", () => {
    expect(settled(gridRun({ shortage: -2, inertia: 5, reserve: 3 }))).toBeGreaterThan(50.1);
  });

  it("sheds demand only when the loss is larger than the reserve can carry", () => {
    const last = (shortage: number) => gridRun({ shortage, inertia: 7.2, reserve: 3.5 }).at(-1)!.shed;
    expect(last(3.5)).toBe(false);
    expect(last(8)).toBe(true);
  });

  it("repeats Britain in 2019: down to 48.8 Hz, a cut, and recovery", () => {
    const run = gridRun(BRITAIN_2019);
    expect(lowestFrequency(run)).toBeLessThanOrEqual(SHED_AT);
    expect(lowestFrequency(run)).toBeGreaterThan(SHED_AT - 0.05);
    expect(settled(run)).toBeGreaterThan(49.6);
    expect(settled(run)).toBeLessThan(50);
  });
});
