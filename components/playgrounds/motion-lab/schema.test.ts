import { describe, expect, it } from "vitest";
import { decodeState, encodeState } from "@/app/[locale]/play/_components/encode-state";
import { motionLabSchema, normaliseState, sameMotion } from "./schema";

describe("motionLabSchema", () => {
  it("rejects values outside the ranges", () => {
    for (const bad of [{ speed: 101 }, { angle: -91 }, { height: -1 }, { mass: 0 }, { diameter: 5 }, { gravity: "sun" }, { spin: -1 }, { pace: "2" }]) {
      expect(motionLabSchema.safeParse(bad).success).toBe(false);
    }
  });

  it("survives the trip through a shared link", () => {
    const state = motionLabSchema.parse({ mode: "turntable", spin: 0.982, disc: 8.5, start: 7.62, heading: -45, sense: "cw", pace: "0.1" });
    expect(decodeState(encodeState(state, motionLabSchema, "blob"), motionLabSchema, "blob")).toEqual(state);
  });

  it("opens at the defaults when a link is broken, and fills in what an older link lacks", () => {
    const open = (s: string) => decodeState(new URLSearchParams({ s }), motionLabSchema, "blob");
    const pack = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");
    const fresh = motionLabSchema.parse({});
    for (const bad of ["%%%", "e30x", pack(null), pack({ speed: null }), pack({ speed: "46" }), pack({ mass: 1e9 })]) {
      expect(open(bad)).toEqual(fresh);
    }
    expect(open(pack({ mode: "turntable", spin: 1, gone: 3 }))).toEqual({ ...fresh, mode: "turntable", spin: 1 });
  });

  it("keeps the puck inside the rim when the disc shrinks", () => {
    const state = motionLabSchema.parse({ disc: 1, start: 3 });
    expect(normaliseState(state).start).toBe(0.95);
  });

  it("knows which controls move the body", () => {
    const state = motionLabSchema.parse({});
    expect(sameMotion(state, { ...state, vacuum: false, pace: "4", spin: 1 })).toBe(true);
    expect(sameMotion(state, { ...state, mass: 1 })).toBe(false);
    expect(sameMotion(state, { ...state, mode: "turntable" })).toBe(false);
  });
});
