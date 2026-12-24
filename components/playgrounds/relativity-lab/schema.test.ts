import { describe, expect, it } from "vitest";
import { decodeState, encodeState } from "@/app/[locale]/play/_components/encode-state";
import { PRESETS } from "./presets";
import { relativityLabSchema, sameRun } from "./schema";

describe("relativityLabSchema", () => {
  it("rejects values outside the ranges", () => {
    for (const bad of [{ beta: 0.9 }, { beta: -0.1 }, { separation: -10 }, { delay: 700 }, { clockBeta: 1 }, { rest: "c" }, { theory: "newton" }]) {
      expect(relativityLabSchema.safeParse(bad).success).toBe(false);
    }
  });

  it("survives the trip through a shared link, all digits of β included", () => {
    for (const preset of Object.values(PRESETS)) {
      const state = relativityLabSchema.parse({ ...preset, delay: -430, rest: "b", contracted: false });
      expect(decodeState(encodeState(state, relativityLabSchema, "blob"), relativityLabSchema, "blob")).toEqual(state);
    }
  });

  it("opens at the defaults when a link is broken", () => {
    expect(decodeState(new URLSearchParams({ s: "%%%" }), relativityLabSchema, "blob")).toEqual(relativityLabSchema.parse({}));
  });

  it("knows which controls belong to the bench in use", () => {
    const state = relativityLabSchema.parse({});
    expect(sameRun(state, { ...state, clockBeta: 0.9 })).toBe(true);
    expect(sameRun(state, { ...state, delay: 10 })).toBe(false);
  });
});
