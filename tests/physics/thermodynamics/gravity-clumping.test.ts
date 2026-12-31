import { describe, expect, it } from "vitest";
import {
  kineticEnergy, meanSeparation, potentialEnergy, spatialEntropy, speedEntropy, startCloud, stepCloud, type CloudStart,
} from "@/lib/physics/thermodynamics/gravity-clumping";

function run(start: CloudStart, gravity: number, steps: number) {
  const cloud = startCloud(start);
  const k0 = kineticEnergy(cloud);
  const s0 = spatialEntropy(cloud);
  const e0 = k0 + potentialEnergy(cloud, gravity);
  for (let i = 0; i < steps; i++) stepCloud(cloud, gravity);
  const k = kineticEnergy(cloud);
  return {
    energyError: Math.abs(k + potentialEnergy(cloud, gravity) - e0) / k0,
    heating: k / k0,
    places: spatialEntropy(cloud) - s0,
    speeds: speedEntropy(k, k0),
    separation: meanSeparation(cloud),
  };
}

describe("a cloud in a box", () => {
  it("spreads evenly without gravity and keeps its temperature", () => {
    const end = run("lump", 0, 1000);
    expect(end.heating).toBeCloseTo(1, 10);
    expect(end.places).toBeGreaterThan(1.7);
    expect(end.separation).toBeCloseTo(0.66, 1);
  });
  it("clumps and warms with gravity, at constant energy", () => {
    const end = run("even", 0.6, 1000);
    expect(end.energyError).toBeLessThan(0.01);
    expect(end.heating).toBeGreaterThan(3);
    expect(end.separation).toBeLessThan(0.5);
    expect(end.places).toBeLessThan(-0.4);
    expect(end.places + end.speeds).toBeGreaterThan(0.8);
  });
});
