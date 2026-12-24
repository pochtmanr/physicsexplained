/**
 * Einstein's train and the two lightning strikes, worked out in both frames.
 *
 * The passenger T sits at the middle of the train and passes the platform
 * observer P at t = t′ = 0, where both origins are. In the platform's frame the
 * lightning strikes both ends of the train at t = 0. S is the platform, S′ the
 * train, moving at +β along x. SI units throughout.
 *
 * Every time below comes from the Lorentz transformation in `simultaneity.ts`
 * or from light at c in the frame named; the two routes are compared in the tests.
 */
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { tPrime } from "./simultaneity";
import { gamma } from "./types";

const C = SPEED_OF_LIGHT;

/** Times of the story in one frame, on that frame's synchronised clocks (s). */
export interface LightningTimes {
  strikeFront: number;
  strikeRear: number;
  /** Light of each strike reaches the passenger. */
  frontAtPassenger: number;
  rearAtPassenger: number;
  /** Light of both strikes reaches the platform observer, at one instant in every frame. */
  bothAtPlatform: number;
}

export interface TrainLightning {
  gamma: number;
  /** Length of the train in the platform's frame, L₀/γ (m); also the distance between the platform's marks. */
  trainLength: number;
  platform: LightningTimes;
  train: LightningTimes;
}

export function trainLightning(beta: number, restLength: number): TrainLightning {
  const g = gamma(beta);
  const trainLength = restLength / g;
  const half = trainLength / 2;
  // Platform's frame: the passenger moves, so the two gaps close at c + v and c − v.
  const platform: LightningTimes = {
    strikeFront: 0,
    strikeRear: 0,
    frontAtPassenger: half / (C * (1 + beta)),
    rearAtPassenger: half / (C * (1 - beta)),
    bothAtPlatform: half / C,
  };
  const at = (t: number, x: number) => tPrime(t, x, beta);
  const v = beta * C;
  return {
    gamma: g,
    trainLength,
    platform,
    train: {
      strikeFront: at(0, half),
      strikeRear: at(0, -half),
      frontAtPassenger: at(platform.frontAtPassenger, v * platform.frontAtPassenger),
      rearAtPassenger: at(platform.rearAtPassenger, v * platform.rearAtPassenger),
      bothAtPlatform: at(platform.bothAtPlatform, 0),
    },
  };
}

/**
 * Reading of a train clock fixed at rest position `x0` (measured on the train
 * from its middle), seen at platform time t: t/γ − βx₀/c.
 */
export function trainClockReading(t: number, x0: number, beta: number): number {
  return t / gamma(beta) - (beta * x0) / C;
}

export type PictureFrame = "platform" | "train";

/**
 * Position at time t of a thing with rest coordinate `x0` in its own frame
 * (`home`), as drawn in the picture of `frame`. In its own frame it stands
 * still; in the other it moves at ±βc and distances are shorter by γ.
 */
export function pictureX(x0: number, home: PictureFrame, frame: PictureFrame, t: number, beta: number): number {
  if (home === frame) return x0;
  const direction = home === "train" ? 1 : -1;
  return x0 / gamma(beta) + direction * beta * C * t;
}

/**
 * Position of the light front that runs inward from one end of the train, in
 * the picture of `frame`. Null before the strike and after it has met both
 * observers.
 */
export function lightFrontX(
  end: "front" | "rear",
  frame: PictureFrame,
  t: number,
  beta: number,
  restLength: number,
): number | null {
  const story = trainLightning(beta, restLength);
  const times = story[frame];
  const strike = end === "front" ? times.strikeFront : times.strikeRear;
  const atPassenger = end === "front" ? times.frontAtPassenger : times.rearAtPassenger;
  if (t < strike || t > Math.max(atPassenger, times.bothAtPlatform)) return null;
  const half = (frame === "train" ? restLength : story.trainLength) / 2;
  const sign = end === "front" ? 1 : -1;
  return sign * (half - C * (t - strike));
}
