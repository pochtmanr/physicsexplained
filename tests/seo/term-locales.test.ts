import { describe, it, expect, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/content/fetch", () => ({ getContentEntry: vi.fn() }));
vi.mock("@/lib/seo/locale-alternates", () => ({ getRealLocaleSet: vi.fn() }));

const source = vi.hoisted(() => ({ override: undefined as unknown }));
vi.mock("@/lib/content/term-articles", async (original) => {
  const real = await original<typeof import("@/lib/content/term-articles")>();
  return {
    ...real,
    termArticleSource: (slug: string) =>
      slug === "half-written" ? (source.override as never) : real.termArticleSource(slug),
  };
});

import { termArticleLocales, termArticleHasLocale } from "@/lib/seo/term-locales";
import { termArticleSlugs } from "@/lib/content/term-articles";
import { GLOSSARY } from "@/lib/content/glossary";
import { makeTopicMetadata } from "@/lib/seo/topic-metadata";
import { getContentEntry } from "@/lib/content/fetch";
import { getRealLocaleSet } from "@/lib/seo/locale-alternates";

describe("languages of a dictionary article", () => {
  it("counts an article with Hebrew text as translated into Hebrew", () => {
    expect(termArticleLocales("entropy")).toEqual(["en", "he"]);
    expect(termArticleHasLocale("entropy", "he")).toBe(true);
  });

  it("finds every article on the site complete in Hebrew", () => {
    const missing = termArticleSlugs().filter((slug) => !termArticleHasLocale(slug, "he"));
    expect(missing).toEqual([]);
  });

  it("does not count an article with an empty Hebrew string", () => {
    source.override = {
      seo: { title: { en: "A", he: "א" }, description: { en: "B", he: "ב" } },
      definition: [{ en: "Text.", he: "" }],
    };
    expect(termArticleLocales("half-written")).toEqual(["en"]);
    source.override = {
      seo: { title: { en: "A", he: "א" }, description: { en: "B", he: "ב" } },
      definition: [{ scene: "X", caption: { en: "Caption." } }],
    };
    expect(termArticleHasLocale("half-written", "he")).toBe(false);
  });

  it("gives a term with no article no languages", () => {
    const stub = GLOSSARY.find((t) => !termArticleSlugs().includes(t.slug))!;
    expect(termArticleLocales(stub.slug)).toEqual([]);
  });
});

describe("metadata of a Hebrew article with no Hebrew row", () => {
  const fallbackEntry = {
    title: "Entropy",
    subtitle: "The state function S.",
    blocks: [],
    meta: {},
    localeFallback: true,
  };

  it("is indexable, canonical to itself, with he in hreflang", async () => {
    (getContentEntry as ReturnType<typeof vi.fn>).mockResolvedValue(fallbackEntry);
    (getRealLocaleSet as ReturnType<typeof vi.fn>).mockResolvedValue(new Set(["en"]));

    const meta = await makeTopicMetadata("glossary", "entropy")({
      params: Promise.resolve({ locale: "he" }),
    });

    expect(meta.robots).toBeUndefined();
    expect(meta.alternates?.canonical).toBe("https://physics.it.com/he/dictionary/entropy");
    expect(meta.alternates?.languages).toEqual({
      en: "https://physics.it.com/dictionary/entropy",
      he: "https://physics.it.com/he/dictionary/entropy",
      "x-default": "https://physics.it.com/dictionary/entropy",
    });
    expect((meta.title as { absolute: string }).absolute).toMatch(/[\u0590-\u05FF]/);
  });

  it("gives the English page the he alternate too", async () => {
    (getContentEntry as ReturnType<typeof vi.fn>).mockResolvedValue({ ...fallbackEntry, localeFallback: false });
    (getRealLocaleSet as ReturnType<typeof vi.fn>).mockResolvedValue(new Set(["en"]));
    const meta = await makeTopicMetadata("glossary", "entropy")({
      params: Promise.resolve({ locale: "en" }),
    });
    expect(meta.alternates?.languages).toHaveProperty("he");
  });

  it("keeps noindex for a term with no article and no Hebrew row", async () => {
    const stub = GLOSSARY.find((t) => !termArticleSlugs().includes(t.slug))!;
    (getContentEntry as ReturnType<typeof vi.fn>).mockResolvedValue(fallbackEntry);
    (getRealLocaleSet as ReturnType<typeof vi.fn>).mockResolvedValue(new Set(["en"]));
    const meta = await makeTopicMetadata("glossary", stub.slug)({
      params: Promise.resolve({ locale: "he" }),
    });
    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.alternates?.languages).not.toHaveProperty("he");
  });
});
