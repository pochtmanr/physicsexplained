/**
 * Kinetic energy at work: stopping a car, a steady push, and the same body
 * seen by observers who move at different speeds. Speeds are far below that
 * of light throughout.
 */
import { kineticEnergy } from "@/lib/physics/energy";

/** km/h to m/s. */
export function kmhToMs(kmh: number): number {
  return kmh / 3.6;
}

/**
 * Braking of a car on a dry road, m/s². With a reaction time of 0.67 s it
 * gives the distances of the British Highway Code to within a metre.
 */
export const DRY_BRAKING = 6.5;
/** Half of that: the Code's rule that a wet road at least doubles the distance. */
export const WET_BRAKING = DRY_BRAKING / 2;

/** Distance covered before the brakes act, m. Proportional to speed. */
export function reactionDistance(v: number, reactionTime: number): number {
  return v * reactionTime;
}

/**
 * Distance with the brakes on, m, from ½mv² = (m·a)·d. The mass drops out,
 * because the grip of the tyres grows with the weight on them.
 */
export function brakingDistance(v: number, deceleration: number): number {
  return (v * v) / (2 * deceleration);
}

export interface PushState {
  /** Speed, m/s. */
  speed: number;
  /** Distance covered from rest, m. */
  distance: number;
  /** Work done by the force so far, J; equal to the kinetic energy. */
  energy: number;
}

/** A body of mass m after a steady net force has acted on it from rest for time t. */
export function pushState(t: number, force: number, mass: number): PushState {
  const speed = (force / mass) * t;
  const distance = 0.5 * (force / mass) * t * t;
  return { speed, distance, energy: force * distance };
}

/** Kinetic energy of a body with velocity v for an observer with velocity w on the same line, J. */
export function kineticEnergySeenBy(mass: number, v: number, w: number): number {
  return kineticEnergy(mass, v - w);
}

/** Relativistic kinetic energy (γ − 1)mc² as a share of ½mv², for β = v/c between 0 and 1. */
export function relativisticExcess(beta: number): number {
  const gamma = 1 / Math.sqrt(1 - beta * beta);
  return (gamma - 1) / (0.5 * beta * beta);
}
