import { describe, expect, it } from "vitest";
import {
  CHAIN_MAX_WAVES,
  CHAIN_TOP_FREQUENCY,
  awakeDensity,
  bestDebyeTemperature,
  chainEnergy,
  chainFrequency,
  chainSoundFrequency,
  debyeCubeRatio,
  debyeData,
  debyeFrequency,
  debyeMiss,
  debyeMolarHeat,
  debyeRatio,
  einsteinAgainstDebye,
  meanPhonons,
  modeDensity,
  phononsPerAtom,
  quantumKelvin,
  quantumMeV,
  squareMeanEnergy,
  thermalMeV,
  typicalX,
} from "@/lib/physics/thermodynamics/dictionary-m5-4";

const sum = (f: (y: number) => number, n = 4000) =>
  Array.from({ length: n }, (_, i) => f((i + 0.5) / n)).reduce((a, b) => a + b, 0) / n;

describe("one square in the energy", () => {
  it("averages ½k_BT whatever its constant, and a fourth power ¼k_BT", () => {
    for (const a of [0.25, 1, 4])
      for (const T of [100, 300, 600]) {
        expect(squareMeanEnergy(a, T, 2) / thermalMeV(T)).toBeCloseTo(0.5, 5);
        expect(squareMeanEnergy(a, T, 4) / thermalMeV(T)).toBeCloseTo(0.25, 5);
        expect(typicalX(a, T, 2)).toBeCloseTo(Math.sqrt(T / 300 / a), 5);
      }
    expect(thermalMeV(300)).toBeCloseTo(25.85, 2);
  });
});

describe("a wave in a chain and its phonons", () => {
  it("has a highest frequency and follows sound for long waves", () => {
    expect(chainFrequency(CHAIN_MAX_WAVES)).toBeCloseTo(CHAIN_TOP_FREQUENCY, 0);
    expect(CHAIN_TOP_FREQUENCY / 1e12).toBeCloseTo(7.147, 3);
    expect(chainFrequency(1) / chainSoundFrequency(1)).toBeGreaterThan(0.99);
    expect(chainFrequency(12) / chainSoundFrequency(12)).toBeCloseTo(2 / Math.PI, 6);
  });
  it("climbs in steps hν", () => {
    expect(chainEnergy(3, 4) - chainEnergy(3, 3)).toBeCloseTo(quantumMeV(chainFrequency(3)), 9);
    expect(quantumMeV(1e12)).toBeCloseTo(4.136, 3);
    expect(quantumKelvin(1e12)).toBeCloseTo(47.99, 2);
  });
  it("holds k_BT/hν phonons when the step is small", () => {
    expect(meanPhonons(1000, 300)).toBeCloseTo(6.251e9, -7);
    expect(meanPhonons(CHAIN_TOP_FREQUENCY, 300)).toBeCloseTo(0.468, 3);
  });
});

describe("the Debye solid", () => {
  it("gives the published values of the Debye function and its limits", () => {
    expect(debyeRatio(1)).toBeCloseTo(0.952, 3);
    expect(debyeRatio(0.5)).toBeCloseTo(0.825, 3);
    expect(debyeRatio(0.25)).toBeCloseTo(0.503, 3);
    expect(debyeRatio(100)).toBeCloseTo(1, 4);
    expect(debyeRatio(0)).toBe(0);
    expect(debyeRatio(0.02) / debyeCubeRatio(0.02)).toBeCloseTo(1, 5);
    expect(einsteinAgainstDebye(0.05)).toBeLessThan(debyeRatio(0.05) / 300);
  });
  it("is the area of the awake vibrations, of which there are three per atom", () => {
    expect(sum(modeDensity)).toBeCloseTo(3, 5);
    for (const t of [0.1, 0.4, 2]) expect(sum((y) => awakeDensity(y, t)) / 3).toBeCloseTo(debyeRatio(t), 5);
  });
  it("counts phonons", () => {
    expect(phononsPerAtom(300 / 343)).toBeCloseTo(2.65, 2);
    expect(1 / phononsPerAtom(10 / 343)).toBeCloseTo(1865, -1);
    expect(debyeFrequency(105) / 1e12).toBeCloseTo(2.19, 2);
  });
  it("meets the measured heat capacities", () => {
    expect(debyeData("copper").at(-1)!.c).toBeCloseTo(24.53, 2);
    expect(debyeMolarHeat(10, 343)).toBeCloseTo(0.0482, 4);
    expect((["lead", "copper", "aluminium", "diamond"] as const).map(bestDebyeTemperature)).toEqual([88, 306, 379, 1856]);
    expect(debyeMiss("diamond", 1856)).toBeLessThan(0.04);
    expect(debyeMiss("copper", 306)).toBeCloseTo(0.34, 2);
    expect(debyeMiss("copper", 343)).toBeCloseTo(1.02, 2);
    expect(debyeMolarHeat(300, 2230)).toBeCloseTo(4.13, 2);
    expect(debyeRatio(300 / 1856)).toBeCloseTo(0.25, 2);
    expect(debyeRatio(60 / 343)).toBeCloseTo(0.294, 1);
  });
});
