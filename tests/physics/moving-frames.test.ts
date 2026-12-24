import { describe, expect, it } from "vitest";
import { foucaultRotationPeriodHours } from "@/lib/physics/rotating-frame";
import { swingPlaneTurn } from "@/lib/physics/earth-rotation";
import {
  ballSpeedInCarriage,
  ballTravelInCarriage,
  ballTravelOnTrack,
  coneAngleSwept,
  hangingLamp,
  liquidMirrorFocalLength,
  rpmToRadPerSecond,
  spinningSurfaceHeight,
  spinningSurfaceRise,
  spinningSurfaceSlope,
  tangentConeSector,
} from "@/lib/physics/moving-frames";

describe("a free ball in a train", () => {
  it("moves uniformly in both frames when the train does", () => {
    const p = { train: 2, acceleration: 0, roll: 1 };
    expect(ballTravelOnTrack(p, 4)).toBeCloseTo(12);
    expect(ballTravelInCarriage(p, 4)).toBeCloseTo(4);
    expect(ballTravelInCarriage(p, 2)).toBeCloseTo(2);
  });
  it("turns back in a carriage that speeds up, and still moves uniformly on the track", () => {
    const p = { train: 2, acceleration: 0.5, roll: 1 };
    expect(ballSpeedInCarriage(p, 2)).toBeCloseTo(0);
    expect(ballTravelInCarriage(p, 2)).toBeCloseTo(1);
    expect(ballTravelInCarriage(p, 4)).toBeCloseTo(0);
    expect(ballTravelOnTrack(p, 4)).toBeCloseTo(12);
  });
});

describe("a lamp in an accelerating carriage", () => {
  it("hangs along the total of weight and fictitious force", () => {
    const l = hangingLamp(1, 1);
    expect(l.tilt).toBeCloseTo(5.82, 2);
    expect(hangingLamp(1, 9.80665).tilt).toBeCloseTo(45);
    expect(hangingLamp(1, 0)).toMatchObject({ tilt: 0, apparent: 1 });
    expect(hangingLamp(5, 1).tilt).toBeCloseTo(l.tilt);
    expect(l.tension * Math.sin((l.tilt * Math.PI) / 180)).toBeCloseTo(l.fictitious);
    expect(l.tension * Math.cos((l.tilt * Math.PI) / 180)).toBeCloseTo(l.weight);
  });
});

describe("water in a spinning beaker", () => {
  const spin = rpmToRadPerSecond(120);
  it("rises as the square of spin and distance", () => {
    expect(spinningSurfaceRise(spin, 0.1)).toBeCloseTo(0.0805, 4);
    expect(spinningSurfaceRise(2 * spin, 0.1)).toBeCloseTo(4 * spinningSurfaceRise(spin, 0.1));
    expect(spinningSurfaceSlope(spin, 0.1)).toBeCloseTo(58.2, 1);
  });
  it("keeps the amount of water", () => {
    // ∫ h(r) 2πr dr over the beaker equals πR² × depth
    const n = 2000;
    let volume = 0;
    for (let i = 0; i < n; i++) {
      const r = ((i + 0.5) / n) * 0.1;
      volume += spinningSurfaceHeight(spin, r, 0.1, 0.12) * 2 * Math.PI * r * (0.1 / n);
    }
    expect(volume).toBeCloseTo(Math.PI * 0.01 * 0.12, 7);
  });
  it("makes an 8 m mirror at one turn in about 8 seconds", () => {
    expect(liquidMirrorFocalLength((2 * Math.PI) / 8)).toBeCloseTo(7.95, 2);
  });
});

describe("the cone along a circle of latitude", () => {
  it("opens into a sector of 360° times the sine", () => {
    expect(tangentConeSector(30)).toBeCloseTo(180);
    expect(tangentConeSector(90)).toBeCloseTo(360);
    expect(tangentConeSector(48.85)).toBeCloseTo(271.1, 1);
  });
  it("sweeps the angle by which the swing turns", () => {
    const day = foucaultRotationPeriodHours(90);
    expect(coneAngleSwept(48.85, day)).toBeCloseTo(tangentConeSector(48.85), 6);
    expect(coneAngleSwept(48.85, 5)).toBeCloseTo(swingPlaneTurn(48.85, 5), 9);
  });
});
