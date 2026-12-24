/**
 * A body that passes at high speed, square to the line of sight: its shape at one moment of time,
 * and its shape in a photograph, which collects light that left the far parts earlier.
 * Coordinates of the resting body: x along the motion, y up, z away from the camera.
 */
import { gamma } from "@/lib/physics/relativity/types";

export interface BodyPoint {
  x: number;
  y: number;
  z: number;
}

/** Position along the motion at one moment of the camera's time, when the centre is at 0. */
export const measuredX = (p: BodyPoint, beta: number): number => p.x / gamma(beta);

/** How far back along the path (same unit) the point was when its light set out. */
export const lightDelayShift = (z: number, beta: number): number => -beta * z;

/**
 * Position along the motion in the picture of a distant camera. The light from depth z has farther
 * to go, so it left earlier, when the body was βz further back.
 */
export const photographedX = (p: BodyPoint, beta: number): number => measuredX(p, beta) + lightDelayShift(p.z, beta);

/** Angle (radians) of the turned resting body that gives the same photograph (Terrell 1959): sin θ = β. */
export const terrellAngle = (beta: number): number => Math.asin(beta);
