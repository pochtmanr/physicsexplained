import * as THREE from "three";
import { existsSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { STOPS, facing, fit, isAway, placeEnd, stopAt, stopPlace, walk } from "./explore";
import { wormholeSchema, type WormholeState } from "./schema";
import { EYE_IMAGES } from "./sky-shader";
import { SkyImages } from "./textures";

const explore = (more: Partial<WormholeState> = {}) => fit(wormholeSchema.parse({ mode: "explore", ...more }));
const steps = (state: WormholeState, look: number, amount: number, count: number) => {
  let s = state;
  for (let i = 0; i < count; i++) s = fit({ ...s, l: walk(s, look, amount) });
  return s;
};

describe("moving", () => {
  it.each([{}, { length: 6 }])("scrolling forward goes in, through and out: %o", (more) => {
    const there = steps(explore(more), 0, -0.15, 80);
    expect(there.l).toBe(-placeEnd(there));
    // Turned round, forward is the way home.
    const back = steps(there, Math.PI, -0.15, 80);
    expect(back.l).toBe(placeEnd(back));
  });

  it("small steps do not get stuck in the throat", () => {
    expect(stopAt(steps(explore(), 0, -0.01, 900))).toBe("other");
  });

  it("back is back on both sides", () => {
    expect(walk(explore({ l: 3 }), 0, 0.1)).toBeGreaterThan(3);
    expect(walk(explore({ l: -3 }), Math.PI, 0.1)).toBeLessThan(-3);
  });

  it("keeps the view and sliders from older links while discarding retired settings", () => {
    for (const kind of ["bridge", "ellis", "film"]) {
      expect(wormholeSchema.parse({ kind, time: 0.4, width: 0.6, view: "shape" }))
        .toEqual(wormholeSchema.parse({ width: 0.6, view: "shape" }));
    }
  });
});

describe("the three stops", () => {
  it("are inside the way and are what they say", () => {
    for (const more of [{}, { length: 10 }]) {
      const state = explore(more);
      for (const stop of STOPS) {
        const l = stopPlace(state, stop);
        expect(Math.abs(l)).toBeLessThanOrEqual(placeEnd(state));
        expect(stopAt({ ...state, l })).toBe(stop);
      }
    }
  });

  it("turns to the mouth by the shorter way", () => {
    expect(facing(6, 0.4)).toBe(0);
    expect(facing(-6, 0)).toBeCloseTo(Math.PI, 9);
    expect(facing(6, 2 * Math.PI + 0.3)).toBeCloseTo(2 * Math.PI, 9);
    for (const l of [-6, 6]) for (const from of [-9, 0, 2, 7]) expect(isAway(l, facing(l, from))).toBe(false);
    expect([isAway(-6, 0), isAway(6, Math.PI)]).toEqual([true, true]);
  });
});

describe("the space images", () => {
  it("are all there, small skies included", () => {
    for (const [, , file] of EYE_IMAGES) {
      expect(existsSync(`public/images/play/wormhole/${file}.webp`), file).toBe(true);
      if (file.endsWith("sky")) expect(existsSync(`public/images/play/wormhole/${file}-small.webp`), file).toBe(true);
    }
  });

  it("open the simulation even when one fails, with the drawn version in its place", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const seen: number[] = [];
    const images = new SkyImages(false, (p) => seen.push(p), () => {}, async (url) => {
      if (url.includes("mars")) throw new Error("offline");
      return new THREE.Texture();
    });
    images.step(1, true);
    expect(images.shown).toEqual([0, 0, 0]);
    await vi.waitFor(() => expect(images.settled).toBe(true));
    expect(seen.at(-1)).toBe(1);
    images.step(0.016, true);
    expect(images.shown).toEqual([1, 1, 0]);
    expect(error).toHaveBeenCalledOnce();
    images.dispose();
    error.mockRestore();
  });

  it("fade in when they come late", async () => {
    const images = new SkyImages(true, () => {}, () => {}, async () => new THREE.Texture());
    await vi.waitFor(() => expect(images.settled).toBe(true));
    images.step(0.3, false);
    expect(images.shown[0]).toBeGreaterThan(0);
    expect(images.shown[0]).toBeLessThan(1);
  });
});
