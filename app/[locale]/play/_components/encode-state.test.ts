import { describe, expect, it } from "vitest";
import { z } from "zod";
import { wormholeSchema } from "@/components/playgrounds/wormhole/schema";
import { encodeState, decodeState } from "./encode-state";
import { stateQuery } from "./state-query";

const flatSchema = z.object({
  L: z.number().default(1.0),
  theta: z.number().default(0.3),
  mode: z.enum(["small", "exact"]).default("exact"),
});

const blobSchema = z.object({
  preset: z.string().default("figure-8"),
  bodies: z.array(z.object({ id: z.string(), mass: z.number() })).default([]),
});

describe("encode-state — flat (params) mode", () => {
  it("round-trips primitive fields", () => {
    const sp = encodeState({ L: 2.5, theta: 0.4, mode: "small" }, flatSchema, "params");
    expect(sp.get("L")).toBe("2.5");
    expect(sp.get("theta")).toBe("0.4");
    expect(sp.get("mode")).toBe("small");
    const back = decodeState(new URLSearchParams(sp.toString()), flatSchema, "params");
    expect(back).toEqual({ L: 2.5, theta: 0.4, mode: "small" });
  });

  it("returns defaults when params are missing", () => {
    const back = decodeState(new URLSearchParams(""), flatSchema, "params");
    expect(back).toEqual({ L: 1.0, theta: 0.3, mode: "exact" });
  });

  it("falls back to defaults on malformed params", () => {
    const sp = new URLSearchParams("L=not-a-number&mode=invalid");
    const back = decodeState(sp, flatSchema, "params");
    expect(back).toEqual({ L: 1.0, theta: 0.3, mode: "exact" });
  });
});

describe("encode-state — blob mode", () => {
  it("round-trips a structured object via base64", () => {
    const state = {
      preset: "pythagorean",
      bodies: [{ id: "a", mass: 3 }, { id: "b", mass: 4 }],
    };
    const sp = encodeState(state, blobSchema, "blob");
    expect(sp.has("s")).toBe(true);
    const back = decodeState(new URLSearchParams(sp.toString()), blobSchema, "blob");
    expect(back).toEqual(state);
  });

  it("falls back to defaults on malformed base64", () => {
    const sp = new URLSearchParams("s=NOT_VALID_B64!!");
    const back = decodeState(sp, blobSchema, "blob");
    expect(back).toEqual({ preset: "figure-8", bodies: [] });
  });
});

describe("encode-state — short mode", () => {
  const start = wormholeSchema.parse({});

  it("has no query while nothing is changed", () => {
    expect(encodeState(start, wormholeSchema, "short").toString()).toBe("");
  });

  it("lists only what was changed, and reads it back", () => {
    const state = { ...start, mode: "explore" as const, l: -6.25, width: 0.43, markers: true, inset: false };
    const query = encodeState(state, wormholeSchema, "short").toString();
    expect(query).toBe("mode=explore&l=-6.25&width=0.43&inset=false&markers=true");
    expect(decodeState(new URLSearchParams(query), wormholeSchema, "short")).toEqual(state);
  });

  it("still opens the long links people have", () => {
    const old = { ...start, mode: "explore" as const, l: 8.005, length: 0.01, width: 0.43, markers: true };
    const query = encodeState(old, wormholeSchema, "blob");
    expect(decodeState(query, wormholeSchema, "short")).toEqual(old);
  });

  it("drops one bad field, not the others", () => {
    const read = decodeState(new URLSearchParams("mode=explore&width=900&l=3&kind=square&theme=dark"), wormholeSchema, "short");
    expect(read).toEqual({ ...start, mode: "explore", l: 3 });
  });

  it("writes the wormhole's example links short and the others as before", () => {
    expect(stateQuery("wormhole", { mode: "story", chapter: 6 })).toBe("chapter=6");
    expect(stateQuery("black-hole", { preset: "m87" })).toMatch(/^s=/);
  });
});
