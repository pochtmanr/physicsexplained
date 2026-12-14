/**
 * Bodies in a fluid at rest: how deep they settle, and what a spring scale
 * reads while a block is lowered in. SI units. Builds on the fluid statics in
 * `fluids.ts`; forces are positive in the direction their name says.
 */
import { G_STANDARD, buoyantForce, gaugePressure, submergedFraction } from "./fluids";

export interface RestingBody {
  /** Where the body ends up when it is let go. */
  outcome: "floats" | "hovers" | "sinks";
  /** Share of its volume below the surface, 0 to 1. */
  fraction: number;
  /** Pull of gravity, N, down. */
  weight: number;
  /** Push of the fluid, N, up. */
  upthrust: number;
  /** Push of the floor on a body that has sunk, N, up. */
  support: number;
}

/**
 * A body of density `body` at rest in a fluid of density `fluid`. A sunken
 * one is taken to have fluid all round it, under it as well.
 */
export function restingBody(body: number, fluid: number, volume: number): RestingBody {
  const { submergedFraction: fraction } = submergedFraction(body, fluid);
  const weight = body * volume * G_STANDARD;
  const upthrust = buoyantForce(fraction * volume, fluid);
  return {
    outcome: body < fluid ? "floats" : body === fluid ? "hovers" : "sinks",
    fraction,
    weight,
    upthrust,
    support: body > fluid ? weight - upthrust : 0,
  };
}

export interface HangingBlock {
  /** Density of the block and of the fluid, kg/m³. */
  body: number;
  fluid: number;
  /** Edge of the cube, m. */
  edge: number;
}

export interface HangingState {
  /** Extra push of the fluid on the bottom face, N, up. Air pressure left out. */
  bottomPush: number;
  /** Extra push of the fluid on the top face, N, down. */
  topPush: number;
  /** Upthrust: the first minus the second, N. */
  upthrust: number;
  /** What the spring scale shows, N. */
  reading: number;
}

/**
 * A cube denser than the fluid hangs level from a scale, its bottom face at
 * `depth` below the surface (negative: above it). Air pressure acts on both
 * faces alike and cancels, and the buoyancy of the air is left out.
 */
export function hangingBlock(depth: number, { body, fluid, edge }: HangingBlock): HangingState {
  const area = edge * edge;
  const push = (d: number) => gaugePressure(Math.max(0, d), fluid) * area;
  const bottomPush = push(depth);
  const topPush = push(depth - edge);
  const upthrust = bottomPush - topPush;
  return { bottomPush, topPush, upthrust, reading: body * area * edge * G_STANDARD - upthrust };
}
