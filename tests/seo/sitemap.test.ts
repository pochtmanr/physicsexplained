import { describe, it, expect, vi } from "vitest";

const rows = vi.hoisted(() => ({
  value: [] as {
    kind: string;
    slug: string;
    locale: string;
    updated_at: string | null;
  }[],
}));

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase", () => ({
  storageUrl: (path: string) => `https://storage.test/${path}`,
  supabase: {
    from: () => ({
      select: () => ({
        in: () => {
          // Like the real API: at most 1,000 rows a call, whatever is asked.
          const query = {
            order: () => query,
            range: async (from: number, to: number) => ({
              data: rows.value.slice(from, Math.min(to + 1, from + 1000)),
              error: null,
            }),
          };
          return query;
        },
      }),
    }),
  },
}));

import sitemap from "@/app/sitemap";
import { GLOSSARY } from "@/lib/content/glossary";
import { PHYSICISTS } from "@/lib/content/physicists";
import { EQUATIONS } from "@/lib/content/equations";

describe("sitemap", () => {
  it("excludes DB rows whose registry entry is not live, keeps published ones", async () => {
    const realTerm = GLOSSARY[0].slug;
    const realPhysicist = PHYSICISTS[0].slug;
    rows.value = [
      { kind: "topic", slug: "classical-mechanics/kepler", locale: "en", updated_at: null },
      { kind: "topic", slug: "classical-mechanics/not-a-real-topic", locale: "en", updated_at: null },
      // Branch not live → excluded even if a row exists.
      { kind: "topic", slug: "quantum/superposition", locale: "en", updated_at: null },
      { kind: "glossary", slug: realTerm, locale: "en", updated_at: null },
      { kind: "glossary", slug: "not-a-real-term", locale: "en", updated_at: null },
      { kind: "physicist", slug: realPhysicist, locale: "en", updated_at: null },
    ];

    const urls = (await sitemap()).map((e) => e.url);

    expect(urls).toContain("https://physics.it.com/classical-mechanics/kepler");
    expect(urls).toContain(`https://physics.it.com/dictionary/${realTerm}`);
    expect(urls).toContain(`https://physics.it.com/physicists/${realPhysicist}`);
    expect(urls).not.toContain("https://physics.it.com/classical-mechanics/not-a-real-topic");
    expect(urls).not.toContain("https://physics.it.com/quantum/superposition");
    expect(urls).not.toContain("https://physics.it.com/dictionary/not-a-real-term");
  });

  it("includes the equations and play sections", async () => {
    rows.value = [];
    const urls = (await sitemap()).map((e) => e.url);

    expect(urls).toContain("https://physics.it.com/equations");
    expect(urls).toContain(`https://physics.it.com/equations/${EQUATIONS[0].slug}`);
    expect(urls).toContain("https://physics.it.com/play");
  });

  it("lists translated hub pages in every locale with a self-referencing hreflang set", async () => {
    rows.value = [];
    const entries = await sitemap();
    const urls = entries.map((e) => e.url);

    for (const path of ["", "/branches", "/dictionary", "/physicists", "/library", "/play", "/privacy", "/classical-mechanics"]) {
      expect(urls).toContain(`https://physics.it.com/he${path}`);
    }
    const heHome = entries.find((e) => e.url === "https://physics.it.com/he")!;
    expect(heHome.alternates?.languages).toEqual({
      en: "https://physics.it.com/",
      he: "https://physics.it.com/he",
      "x-default": "https://physics.it.com/",
    });
  });

  it("keeps English-only sections out of other locales", async () => {
    rows.value = [];
    const entries = await sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls).not.toContain("https://physics.it.com/he/equations");
    const equations = entries.find((e) => e.url === "https://physics.it.com/equations")!;
    expect(equations.alternates?.languages).toEqual({
      en: "https://physics.it.com/equations",
      "x-default": "https://physics.it.com/equations",
    });
  });

  it("lists the About page in every locale", async () => {
    rows.value = [];
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls).toContain("https://physics.it.com/about");
    expect(urls).toContain("https://physics.it.com/he/about");
    expect(urls).toContain("https://physics.it.com/app");
    expect(urls).toContain("https://physics.it.com/he/app");
  });

  it("lists the Support page in every locale", async () => {
    rows.value = [];
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls).toContain("https://physics.it.com/support");
    expect(urls).toContain("https://physics.it.com/he/support");
  });

  it("includes problem pages", async () => {
    rows.value = [];
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls.some((u) => /\/classical-mechanics\/[^/]+\/problems\//.test(u))).toBe(true);
  });

  it("drops rows in locales the site does not route", async () => {
    rows.value = [
      { kind: "topic", slug: "classical-mechanics/kepler", locale: "en", updated_at: null },
      { kind: "topic", slug: "classical-mechanics/kepler", locale: "ru", updated_at: null },
    ];
    const entries = await sitemap();
    expect(entries.some((e) => e.url.includes("/ru/"))).toBe(false);
    const kepler = entries.find((e) => e.url.endsWith("/classical-mechanics/kepler"))!;
    expect(Object.keys(kepler.alternates?.languages ?? {}).sort()).toEqual(["en", "x-default"]);
  });

  it("does not stamp static pages with the build time", async () => {
    rows.value = [];
    const entries = await sitemap();
    const home = entries.find((e) => e.url === "https://physics.it.com/")!;
    expect(home.lastModified).toBe("2026-12-26T00:00:00.000Z");
  });

  it("reads past the API's 1,000-row page", async () => {
    // 1,200 filler rows sort ahead of the real one, so it is on the second page.
    rows.value = [
      ...Array.from({ length: 1200 }, (_, i) => ({
        kind: "glossary",
        slug: `filler-${i}`,
        locale: "en",
        updated_at: null,
      })),
      { kind: "topic", slug: "classical-mechanics/kepler", locale: "en", updated_at: null },
    ];
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls).toContain("https://physics.it.com/classical-mechanics/kepler");
  });

  it("lists a term in Hebrew when its article has Hebrew, even with no Hebrew row", async () => {
    rows.value = [{ kind: "glossary", slug: "entropy", locale: "en", updated_at: "2026-12-01T00:00:00.000Z" }];
    const entries = await sitemap();
    const he = entries.find((e) => e.url === "https://physics.it.com/he/dictionary/entropy");
    expect(he).toBeDefined();
    expect(he!.alternates?.languages).toEqual({
      en: "https://physics.it.com/dictionary/entropy",
      he: "https://physics.it.com/he/dictionary/entropy",
      "x-default": "https://physics.it.com/dictionary/entropy",
    });
    const en = entries.find((e) => e.url === "https://physics.it.com/dictionary/entropy")!;
    expect(en.alternates?.languages).toHaveProperty("he");
    // Once, not twice, when the Hebrew row does exist.
    rows.value.push({ kind: "glossary", slug: "entropy", locale: "he", updated_at: null });
    const again = (await sitemap()).filter((e) => e.url === "https://physics.it.com/he/dictionary/entropy");
    expect(again).toHaveLength(1);
  });

  it("lists no frame-only page", async () => {
    rows.value = [];
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls.filter((url) => /\/embed(\/|$)/.test(url))).toEqual([]);
  });
});
