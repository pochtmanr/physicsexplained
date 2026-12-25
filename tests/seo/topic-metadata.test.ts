import { describe, it, expect, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/content/fetch", () => ({
  getContentEntry: vi.fn(),
}));
vi.mock("@/lib/seo/locale-alternates", () => ({
  getRealLocaleSet: vi.fn(),
}));

import { makeTopicMetadata } from "@/lib/seo/topic-metadata";
import { getContentEntry } from "@/lib/content/fetch";
import { getRealLocaleSet } from "@/lib/seo/locale-alternates";

describe("makeTopicMetadata", () => {
  it("returns full metadata for a real EN topic", async () => {
    (getContentEntry as ReturnType<typeof vi.fn>).mockResolvedValue({
      title: "The Simple Pendulum",
      subtitle: "Why every clock ticked.",
      blocks: [],
      meta: {},
      localeFallback: false,
    });
    (getRealLocaleSet as ReturnType<typeof vi.fn>).mockResolvedValue(new Set(["en"]));

    const fn = makeTopicMetadata("topic", "classical-mechanics/the-simple-pendulum");
    const meta = await fn({ params: Promise.resolve({ locale: "en" }) });

    // The hand-written search title and description win over the entry's own.
    expect((meta.title as { absolute: string }).absolute).toContain("Simple Pendulum");
    expect(meta.description).toContain("T = 2π√(L/g)");
    expect(meta.alternates?.canonical).toBe(
      "https://physics.it.com/classical-mechanics/the-simple-pendulum",
    );
    expect(meta.openGraph?.url).toBe(
      "https://physics.it.com/classical-mechanics/the-simple-pendulum",
    );
    expect(meta.robots).toBeUndefined();
  });

  it("noindex + canonical-back-to-EN when localeFallback=true", async () => {
    (getContentEntry as ReturnType<typeof vi.fn>).mockResolvedValue({
      title: "The Simple Pendulum",
      subtitle: "Why every clock ticked.",
      blocks: [],
      meta: {},
      localeFallback: true,
    });
    (getRealLocaleSet as ReturnType<typeof vi.fn>).mockResolvedValue(new Set(["en"]));

    const fn = makeTopicMetadata("topic", "classical-mechanics/the-simple-pendulum");
    const meta = await fn({ params: Promise.resolve({ locale: "he" }) });

    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.alternates?.canonical).toBe(
      "https://physics.it.com/classical-mechanics/the-simple-pendulum",
    );
    // An untranslated fallback must not claim a Hebrew version exists.
    expect(meta.alternates?.languages).not.toHaveProperty("he");
  });

  it("includes hreflang alternates only for sibling locales with real rows", async () => {
    (getContentEntry as ReturnType<typeof vi.fn>).mockResolvedValue({
      title: "Foo",
      subtitle: "Bar",
      blocks: [],
      meta: {},
      localeFallback: false,
    });
    (getRealLocaleSet as ReturnType<typeof vi.fn>).mockResolvedValue(new Set(["en", "he"]));

    const fn = makeTopicMetadata("topic", "classical-mechanics/foo");
    const meta = await fn({ params: Promise.resolve({ locale: "en" }) });

    expect(meta.alternates?.languages).toEqual({
      en: "https://physics.it.com/classical-mechanics/foo",
      he: "https://physics.it.com/he/classical-mechanics/foo",
      "x-default": "https://physics.it.com/classical-mechanics/foo",
    });
  });

  it("a translated page is self-canonical and keeps the full hreflang set", async () => {
    (getContentEntry as ReturnType<typeof vi.fn>).mockResolvedValue({
      title: "Foo",
      subtitle: "Bar",
      blocks: [],
      meta: {},
      localeFallback: false,
    });
    (getRealLocaleSet as ReturnType<typeof vi.fn>).mockResolvedValue(new Set(["en", "he"]));

    const fn = makeTopicMetadata("topic", "classical-mechanics/foo");
    const meta = await fn({ params: Promise.resolve({ locale: "he" }) });

    expect(meta.alternates?.canonical).toBe("https://physics.it.com/he/classical-mechanics/foo");
    expect(Object.keys(meta.alternates?.languages ?? {}).sort()).toEqual(["en", "he", "x-default"]);
    // The Markdown mirror is English-only.
    expect(meta.alternates?.types).toBeUndefined();
  });

  it("advertises the Markdown mirror on English pages", async () => {
    (getContentEntry as ReturnType<typeof vi.fn>).mockResolvedValue({
      title: "Foo",
      subtitle: "Bar",
      blocks: [],
      meta: {},
      localeFallback: false,
    });
    (getRealLocaleSet as ReturnType<typeof vi.fn>).mockResolvedValue(new Set(["en"]));

    const fn = makeTopicMetadata("topic", "classical-mechanics/foo");
    const meta = await fn({ params: Promise.resolve({ locale: "en" }) });

    expect(meta.alternates?.types).toEqual({
      "text/markdown": "https://physics.it.com/classical-mechanics/foo.md",
    });
  });

  it("returns empty metadata when entry not found", async () => {
    (getContentEntry as ReturnType<typeof vi.fn>).mockResolvedValue(null);
    const fn = makeTopicMetadata("topic", "missing");
    const meta = await fn({ params: Promise.resolve({ locale: "en" }) });
    expect(meta).toEqual({});
  });
});
