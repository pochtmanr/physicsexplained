import { describe, expect, it } from "vitest";
import { decodeState, encodeState } from "@/app/[locale]/play/_components/encode-state";
import { WORLD } from "./physics";
import {
  APART,
  CHARGES_MAX,
  chargeIndex,
  electricFieldLabSchema,
  freeSpot,
  moveThing,
  normaliseState,
  placeCharge,
  runKey,
  thingsIn,
  withLayer,
} from "./schema";

const fresh = electricFieldLabSchema.parse({});

describe("electricFieldLabSchema", () => {
  it("rejects values outside the ranges", () => {
    const nine = Array.from({ length: CHARGES_MAX + 1 }, (_, i) => ({ x: i, y: 0, q: 1 }));
    for (const bad of [{ charges: nine }, { charges: [{ x: 11, y: 0, q: 1 }] }, { mode: "x" }, { launch: -1 }, { a: { x: 0, y: 8 } }, { ring: { x: 0, y: 0, r: 0 } }]) {
      expect(electricFieldLabSchema.safeParse(bad).success).toBe(false);
    }
  });

  it("survives the trip through a shared link, and a broken link opens the defaults", () => {
    const state = { ...fresh, mode: "path" as const, charges: [{ x: 1.25, y: -2, q: -4.5 }], particle: "dust" as const, map: true };
    expect(decodeState(encodeState(state, electricFieldLabSchema, "blob"), electricFieldLabSchema, "blob")).toEqual(state);
    expect(decodeState(new URLSearchParams({ s: "e30x" }), electricFieldLabSchema, "blob")).toEqual(fresh);
    expect(electricFieldLabSchema.parse({ charges: [] }).charges).toEqual([]);
  });

  it("is brought into a state the lab can be in", () => {
    expect(normaliseState(fresh)).toBe(fresh);
    const over = normaliseState({ ...fresh, plane: true, loop: true, charges: [{ x: 0, y: -7, q: 9 }] });
    expect(over).toMatchObject({ loop: false, charges: [{ x: 0, y: -4.5, q: 5 }] });
    const atom = normaliseState({ ...fresh, scale: "nucleus", plane: true, particle: "electron" });
    expect(atom).toMatchObject({ plane: false, particle: "alpha", test: 1, charges: [{ q: 3 }, { q: 1 }] });
  });

  it("switches what belongs together", () => {
    expect(withLayer({ ...fresh, probes: false }, "cut", true)).toMatchObject({ cut: true, probes: true });
    expect(withLayer({ ...fresh, cut: true }, "probes", false)).toMatchObject({ cut: false, probes: false });
    expect(withLayer({ ...fresh, plane: true }, "loop", true)).toMatchObject({ loop: true, plane: false });
  });

  it("knows what moves the particle", () => {
    expect(runKey({ ...fresh, map: true, a: { x: 1, y: 1 } })).toBe(runKey(fresh));
    expect(runKey({ ...fresh, launch: 5 })).not.toBe(runKey(fresh));
  });
});

describe("places", () => {
  it("keep charges in the picture and apart", () => {
    expect(placeCharge(fresh, 0, 50, -50)).toEqual({ x: WORLD.x, y: -WORLD.y });
    expect(placeCharge(fresh, 0, 3, APART / 2)).toBeNull();
    expect(moveThing(fresh, "c0", 3, 0)).toEqual({});
    expect(moveThing(fresh, "b", 2.004, 20)).toEqual({ b: { x: 2, y: WORLD.y } });
    expect(moveThing(fresh, "ring", 1, 1)).toEqual({ ring: { x: 1, y: 1, r: fresh.ring.r } });
  });

  it("find room for each new charge up to the last", () => {
    let state = { ...fresh, charges: [] as typeof fresh.charges };
    for (let i = 0; i < CHARGES_MAX; i++) {
      const spot = freeSpot(state);
      expect(placeCharge(state, -1, spot.x, spot.y)).toEqual(spot);
      state = { ...state, charges: [...state.charges, { ...spot, q: 2 }] };
    }
    expect(electricFieldLabSchema.safeParse(state).success).toBe(true);
  });

  it("list what can be chosen", () => {
    expect(thingsIn(fresh)).toEqual(["c0", "c1", "a", "b"]);
    expect(thingsIn({ ...fresh, mode: "path" })).toEqual(["c0", "c1", "start"]);
    expect(chargeIndex("c7")).toBe(7);
    expect(chargeIndex("ring")).toBeNull();
  });
});
