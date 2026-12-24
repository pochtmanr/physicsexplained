import { describe, expect, it } from "vitest";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import {
  lightFrontX,
  pictureX,
  trainClockReading,
  trainLightning,
} from "@/lib/physics/relativity/train-lightning";

const C = SPEED_OF_LIGHT;
const L0 = 600;
const HALF_TRIP = L0 / 2 / C; // 1.0007 µs
const BETAS = [0, 0.1, 0.3, 0.6, 0.7];

describe("trainLightning", () => {
  it("gives the round numbers at 0.6c", () => {
    const s = trainLightning(0.6, L0);
    const unit = (t: number) => t / HALF_TRIP;
    expect(s.gamma).toBeCloseTo(1.25, 12);
    expect(s.trainLength).toBeCloseTo(480, 9);
    expect(unit(s.platform.frontAtPassenger)).toBeCloseTo(0.5, 12);
    expect(unit(s.platform.rearAtPassenger)).toBeCloseTo(2, 12);
    expect(unit(s.platform.bothAtPlatform)).toBeCloseTo(0.8, 12);
    expect(unit(s.train.strikeFront)).toBeCloseTo(-0.6, 12);
    expect(unit(s.train.strikeRear)).toBeCloseTo(0.6, 12);
    expect(unit(s.train.frontAtPassenger)).toBeCloseTo(0.4, 12);
    expect(unit(s.train.rearAtPassenger)).toBeCloseTo(1.6, 12);
    expect(unit(s.train.bothAtPlatform)).toBeCloseTo(1, 12);
  });

  it.each(BETAS)("is a consistent story in the train's frame at β = %s", (beta) => {
    const { train, platform, trainLength, gamma } = trainLightning(beta, L0);
    // Passenger at rest, midway: both trips take L₀/2c.
    expect(train.frontAtPassenger - train.strikeFront).toBeCloseTo(HALF_TRIP, 15);
    expect(train.rearAtPassenger - train.strikeRear).toBeCloseTo(HALF_TRIP, 15);
    // Front first by γvΔx/c² = βL₀/c.
    expect(train.strikeRear - train.strikeFront).toBeCloseTo((gamma * beta * trainLength) / C, 15);
    // The passenger's one clock runs slow in the platform's frame.
    expect(train.rearAtPassenger).toBeCloseTo(platform.rearAtPassenger / gamma, 15);
  });
});

describe("the two pictures", () => {
  it.each(BETAS)("light runs at c and meets both observers when it should, β = %s", (beta) => {
    const story = trainLightning(beta, L0);
    for (const frame of ["platform", "train"] as const) {
      const times = story[frame];
      for (const end of ["front", "rear"] as const) {
        const atT = end === "front" ? times.frontAtPassenger : times.rearAtPassenger;
        expect(lightFrontX(end, frame, atT, beta, L0)!).toBeCloseTo(pictureX(0, "train", frame, atT, beta), 6);
        const atP = times.bothAtPlatform;
        expect(lightFrontX(end, frame, atP, beta, L0)!).toBeCloseTo(pictureX(0, "platform", frame, atP, beta), 6);
        const strike = end === "front" ? times.strikeFront : times.strikeRear;
        const x0 = ((end === "front" ? 1 : -1) * L0) / 2;
        expect(lightFrontX(end, frame, strike, beta, L0)!).toBeCloseTo(pictureX(x0, "train", frame, strike, beta), 6);
        // The platform's mark is at the same spot when the lightning strikes.
        const mark = ((end === "front" ? 1 : -1) * story.trainLength) / 2;
        expect(pictureX(mark, "platform", frame, strike, beta)).toBeCloseTo(pictureX(x0, "train", frame, strike, beta), 6);
      }
    }
  });

  it("shortens whichever body moves", () => {
    const length = (home: "train" | "platform", frame: "train" | "platform") =>
      pictureX(300, home, frame, 1e-6, 0.6) - pictureX(-300, home, frame, 1e-6, 0.6);
    expect(length("train", "platform")).toBeCloseTo(480, 6);
    expect(length("platform", "train")).toBeCloseTo(480, 6);
    expect(length("train", "train")).toBe(600);
  });

  it("shows light only between the strike and the last meeting", () => {
    expect(lightFrontX("front", "train", -0.7e-6, 0.6, L0)).toBeNull();
    expect(lightFrontX("rear", "train", 0, 0.6, L0)).toBeNull();
    expect(lightFrontX("rear", "platform", 2.1e-6, 0.6, L0)).toBeNull();
  });
});

describe("trainClockReading", () => {
  it("reads the train's time of the strike at each end, at platform time 0", () => {
    const { train } = trainLightning(0.6, L0);
    expect(trainClockReading(0, 300, 0.6)).toBeCloseTo(train.strikeFront, 15);
    expect(trainClockReading(0, -300, 0.6)).toBeCloseTo(train.strikeRear, 15);
  });
});
