import { describe, expect, it } from "vitest";
import { resolveContact } from "@/lib/physics/collisions";
import { GLOW_LIFE_S, addImpact, clearEffects, createEffects, updateEffects } from "./effects";

const { bodies, event } = resolveContact(
  [
    { id: "a", mass: 5, x: -0.05, y: 0, vx: 1, vy: 0 },
    { id: "b", mass: 5, x: 0.05, y: 0, vx: -1, vy: 0 },
  ],
  0,
  1,
);

describe("collision effects", () => {
  it("shows a flash, a glow and dust, then fades completely", () => {
    const fx = createEffects();
    addImpact(fx, event);
    expect(fx.flashes).toHaveLength(1);
    expect(fx.glows.has(event.survivorId)).toBe(true);
    expect(fx.dust.length).toBeGreaterThan(0);
    for (let t = 0; t < GLOW_LIFE_S + 0.1; t += 1 / 60) updateEffects(fx, bodies, 1 / 60, 1 / 60);
    expect(fx).toEqual(createEffects());
  });

  it("caps the dust and clears on reset", () => {
    const fx = createEffects();
    for (let i = 0; i < 50; i++) addImpact(fx, event);
    expect(fx.dust.length).toBeLessThanOrEqual(160);
    clearEffects(fx);
    expect(fx).toEqual(createEffects());
  });
});
