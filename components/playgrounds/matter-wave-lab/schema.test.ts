import { describe, expect, it } from "vitest";
import { decodeState, encodeState } from "@/app/[locale]/play/_components/encode-state";
import { matterWaveLabSchema } from "./schema";

describe("matterWaveLabSchema", () => {
  it("fills in defaults", () => {
    expect(matterWaveLabSchema.parse({})).toMatchObject({ particle: "electron", target: "two", which: 0, curve: true });
  });

  it("rejects values outside every bench's range", () => {
    for (const bad of [{ drive: 10 }, { a: 1 }, { d: 1e7 }, { distance: 50 }, { which: 1.2 }, { rate: 0 }, { particle: "proton" }]) {
      expect(matterWaveLabSchema.safeParse(bad).success).toBe(false);
    }
  });

  it("survives the trip through a shared link", () => {
    const state = matterWaveLabSchema.parse({ particle: "c60", drive: 200, a: 55, d: 100, distance: 1.2, which: 0.35 });
    expect(decodeState(encodeState(state, matterWaveLabSchema, "blob"), matterWaveLabSchema, "blob")).toEqual(state);
  });
});
