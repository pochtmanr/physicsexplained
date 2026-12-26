import { describe, expect, it, vi } from "vitest";
import { NextRequest, NextResponse } from "next/server";

vi.mock("next-intl/middleware", () => ({
  default: () => () => NextResponse.next(),
}));

import middleware from "@/middleware";
import { EMBED_PLAYGROUND_SLUGS, isUnknownEmbed } from "@/lib/embed/known";
import { PLAYGROUND_SLUGS } from "@/app/[locale]/play/_components/playground-meta";

const get = (path: string) => middleware(new NextRequest(`https://physics.it.com${path}`));

describe("embed pages in the middleware", () => {
  it.each([
    "/embed/figure/NopeScene",
    "/he/embed/figure/NopeScene",
    "/embed/figure/constructor",
    "/embed/figure/__proto__",
    "/embed/figure/%E0%A4%A",
    "/embed/play/nope",
    "/he/embed/play/constructor",
  ])("answers %s with a real 404", async (path) => {
    const res = await get(path);
    expect(res.status).toBe(404);
  });

  it.each([
    "/embed/figure/DampedPendulumScene",
    "/he/embed/figure/DampedPendulumScene",
    "/embed/play/orbital-mechanics",
    "/he/embed/play/black-hole",
  ])(
    "lets %s through without asking for a session",
    async (path) => {
      const res = await get(path);
      expect(res.status).toBe(200);
      expect(res.headers.get("location")).toBeNull();
    },
  );

  it("knows the same playgrounds as the registry", () => {
    expect([...EMBED_PLAYGROUND_SLUGS].sort()).toEqual([...PLAYGROUND_SLUGS].sort());
  });

  it("only judges embed paths", () => {
    expect(isUnknownEmbed("/")).toBe(false);
    expect(isUnknownEmbed("/play/nope")).toBe(false);
    expect(isUnknownEmbed("/classical-mechanics/kepler")).toBe(false);
    expect(isUnknownEmbed("/embed/figure/DampedPendulumScene")).toBe(false);
    expect(isUnknownEmbed("/embed/figure/Nope")).toBe(true);
  });
});
