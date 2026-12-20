// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({
  getSsrClient: vi.fn(),
  getServiceClient: vi.fn(),
  getRequestClient: vi.fn(),
}));
vi.mock("@/lib/rate-limit", () => ({
  enforceIpRateLimit: vi.fn(async () => ({ ok: true })),
  getClientIp: vi.fn(() => "127.0.0.1"),
}));
vi.mock("@/lib/content/fetch", () => ({
  getContentEntry: vi.fn(),
  getContentEntriesBySlug: vi.fn(),
}));

import { GET } from "@/app/api/physicists/[slug]/route";
import { getContentEntriesBySlug, getContentEntry } from "@/lib/content/fetch";
import { absoluteUrl, buildPhysicistPayload } from "@/lib/physicists/client-payload";
import { getExhibits } from "@/lib/content/physicist-exhibits";
import { getPhysicistTerms } from "@/lib/content/physicist-terms";

const mockedEntry = vi.mocked(getContentEntry);
const mockedTerms = vi.mocked(getContentEntriesBySlug);

const TOP_KEYS = [
  "born", "contributions", "died", "figures", "formulas", "links", "locale", "nationality",
  "portrait", "relatedTopics", "slug", "table", "terms", "works",
];

function req(slug: string, locale = "en") {
  return GET(new Request(`http://localhost/api/physicists/${slug}?locale=${locale}`), {
    params: Promise.resolve({ slug }),
  });
}

function entry(meta: Record<string, unknown>) {
  return { title: "Galileo Galilei", meta, blocks: [], localeFallback: false } as never;
}

describe("GET /api/physicists/[slug]", () => {
  beforeEach(() => {
    mockedEntry.mockReset();
    mockedTerms.mockReset();
  });

  it("404s an unknown slug without reading the database", async () => {
    const res = await req("not-a-physicist");
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "NOT_FOUND" });
    expect(mockedEntry).not.toHaveBeenCalled();
  });

  it("returns the page in the asked locale", async () => {
    mockedEntry.mockResolvedValue(entry({
      born: "1564", died: "1642", nationality: "Italian",
      contributions: ["Telescopic astronomy"],
      majorWorks: ["Sidereus Nuncius (1610) — the moons of Jupiter"],
      sameAs: ["https://en.wikipedia.org/wiki/Galileo_Galilei"],
    }));
    mockedTerms.mockResolvedValue([{ slug: "telescope", title: "טלסקופ" }] as never);

    const res = await req("galileo-galilei", "he");
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(Object.keys(body).sort()).toEqual(TOP_KEYS);
    expect(body.locale).toBe("he");
    expect(body.works).toEqual([{ title: "Sidereus Nuncius", year: "1610", description: "the moons of Jupiter" }]);
    expect(body.terms).toEqual([{ slug: "telescope", title: "טלסקופ" }]);
    expect(body.formulas[0].text).toBe(getExhibits("galileo-galilei").formulas[0].text.he);
    expect(body.formulas[0].topic.topicSlug).toBe("motion-in-a-straight-line");
    expect(body.links.at(-1)).toMatchObject({ url: "https://en.wikipedia.org/wiki/Galileo_Galilei", label: "Galileo Galilei" });
    expect(body.table.rows[0][0]).toBe("איו");
  });

  it("falls back to English for an unknown locale", async () => {
    mockedEntry.mockResolvedValue(entry({}));
    mockedTerms.mockResolvedValue([] as never);
    const body = await (await req("isaac-newton", "xx")).json();
    expect(body.locale).toBe("en");
  });

  it("answers DB_ERR without the provider's message", async () => {
    mockedEntry.mockRejectedValue(new Error("connection refused at 10.0.0.1"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await req("isaac-newton");
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "DB_ERR" });
  });
});

describe("buildPhysicistPayload", () => {
  it("makes site paths absolute and keeps storage URLs", () => {
    expect(absoluteUrl("/images/physicists/x/portrait.avif")).toMatch(/^https?:\/\/[^/]+\/images\/physicists\/x\/portrait\.avif$/);
    expect(absoluteUrl("https://cdn.example/a.avif")).toBe("https://cdn.example/a.avif");
  });

  it("leaves out a term with no published entry", () => {
    const slug = "galileo-galilei";
    const first = getPhysicistTerms(slug)[0];
    const payload = buildPhysicistPayload({
      slug, locale: "en", meta: {}, sameAs: [], name: "Galileo Galilei",
      termTitles: new Map([[first, "Telescope"]]),
      publishers: { wikipedia: "Wikipedia", wikidata: "Wikidata" },
    });
    expect(payload.terms).toEqual([{ slug: first, title: "Telescope" }]);
    expect(payload.portrait?.src).toMatch(/^https?:\/\//);
  });
});
