/**
 * Where the traveller is and which way they look, as the shader needs it.
 *
 * The camera stands on a line through the wormhole, l from its middle. Orbiting
 * turns that line (yaw, elevation); looking turns the head away from the throat.
 */
import type { Vec3 } from "./vec";
import { cross, normalize, rotate } from "./vec";

export interface Pose {
  yaw: number;
  elevation: number;
  /** Turn of the head from the throat: to the right, and up. */
  lookYaw: number;
  lookPitch: number;
}

export interface EyeCamera {
  n: Vec3;
  forward: Vec3;
  right: Vec3;
  up: Vec3;
}

export const MAX_ELEVATION = 1.4;

export function eyeCamera(pose: Pose): EyeCamera {
  const ce = Math.cos(pose.elevation);
  const n: Vec3 = [ce * Math.sin(pose.yaw), Math.sin(pose.elevation), ce * Math.cos(pose.yaw)];
  const ahead: Vec3 = [-n[0], -n[1], -n[2]];
  const right0 = normalize(cross(ahead, [0, 1, 0]));
  const up0 = cross(right0, ahead);
  const turned = rotate(ahead, up0, -pose.lookYaw);
  const right = rotate(right0, up0, -pose.lookYaw);
  const forward = rotate(turned, right, pose.lookPitch);
  return { n, forward, right, up: cross(right, forward) };
}

/** Where the marker spheres are, as directions round the wormhole. */
export const BUOY_OURS: Vec3 = normalize([-0.62, -0.1, -0.78]);
export const BUOY_OTHER: Vec3 = normalize([0.75, -0.12, 0.65]);
