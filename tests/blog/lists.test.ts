import { describe, expect, it } from "vitest";
import { buildNewsSitemap, buildRssFeed, xmlEscape } from "@/lib/blog/feed";
import { formatBlogDate, wasUpdated } from "@/lib/blog/format";
import { countBy, relatedPostIds } from "@/lib/blog/related";
import { parseCover, parseSources, toCard, toPost } from "@/lib/blog/rows";
import type { BlogCard, BlogIndexRow } from "@/lib/blog/types";
import { SITE } from "@/lib/seo/config";

function row(over: Partial<BlogIndexRow>): BlogIndexRow {
  return {
    id: "a",
    locale: "en",
    slug: "a",
    title: "A",
    category: "news",
    branch: null,
    tags: [],
    author: "roman-pochtman",
    publishedAt: "2026-12-01T10:00:00.000Z",
    updatedAt: "2026-12-01T10:00:00.000Z",
    ...over,
  };
}

describe("related posts", () => {
  const post = row({ id: "p", tags: ["black-holes", "gravity"], branch: "relativity" });
  const index = [
    post,
    row({ id: "tags", tags: ["black-holes", "gravity"], category: "history" }),
    row({ id: "branch", branch: "relativity", category: "history", publishedAt: "2026-12-05T00:00:00.000Z" }),
    row({ id: "category-only" }),
    row({ id: "nothing", category: "study" }),
    row({ id: "tags", locale: "he", slug: "tags", tags: ["black-holes", "gravity"] }),
  ];

  it("ranks shared tags over the branch, and leaves out posts that share too little", () => {
    expect(relatedPostIds(post, index)).toEqual(["tags", "branch"]);
  });

  it("never offers the post itself or the same post twice", () => {
    const ids = relatedPostIds(post, index, 10);
    expect(ids).not.toContain("p");
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("counts English posts per tag, category and branch", () => {
    expect(countBy(index, "tags")).toEqual([
      { value: "black-holes", count: 2 },
      { value: "gravity", count: 2 },
    ]);
    expect(countBy(index, "branch")).toEqual([{ value: "relativity", count: 2 }]);
    expect(countBy(index, "category")).toContainEqual({ value: "news", count: 2 });
  });
});

describe("rows", () => {
  const raw = {
    id: "p",
    locale: "en",
    slug: "light",
    title: "Light",
    category: "news",
    branch: null,
    tags: ["a", 3],
    author: "roman-pochtman",
    published_at: "2026-12-01T10:00:00.000Z",
    updated_at: null,
    summary: "S",
    cover: { src: "blog/a.jpg", alt: "A", width: 1600, height: 900 },
    pinned: true,
    word_count: 420,
    blocks: [{ type: "paragraph", inlines: ["x"] }, { type: "mystery" }, 7],
    sources: [{ title: "T", url: "https://a.example" }, { title: "Bad", url: "javascript:1" }, null],
    related: { terms: ["entropy"], topics: "no" },
  };

  it("drops what is not what it should be", () => {
    const post = toPost(raw)!;
    expect(post.tags).toEqual(["a"]);
    expect(post.updatedAt).toBe(post.publishedAt);
    expect(post.blocks).toHaveLength(1);
    expect(post.sources).toEqual([{ title: "T", url: "https://a.example" }]);
    expect(post.related).toEqual({ topics: [], terms: ["entropy"], physicists: [], playgrounds: [] });
    expect(post.pinned).toBe(true);
  });

  it("refuses a row without a known category or a publish date", () => {
    expect(toCard({ ...raw, category: "gossip" })).toBeNull();
    expect(toCard({ ...raw, published_at: null })).toBeNull();
  });

  it("wants a cover with a size", () => {
    expect(parseCover({ src: "a.jpg", alt: "A" })).toBeNull();
    expect(parseCover(null)).toBeNull();
    expect(parseSources("no")).toEqual([]);
  });
});

describe("dates", () => {
  it("writes a date for the reader's language, in UTC", () => {
    expect(formatBlogDate("2026-12-28T23:30:00.000Z", "en")).toBe("28 December 2026");
    expect(formatBlogDate("2026-12-28T23:30:00.000Z", "he")).toContain("2026");
    expect(formatBlogDate("not a date", "en")).toBe("");
  });

  it("calls a post updated only a day or more after it was published", () => {
    expect(wasUpdated("2026-12-01T10:00:00Z", "2026-12-01T18:00:00Z")).toBe(false);
    expect(wasUpdated("2026-12-01T10:00:00Z", "2026-12-03T10:00:00Z")).toBe(true);
  });
});

describe("feeds", () => {
  const card: BlogCard = {
    ...row({ id: "p", slug: "light-bends", title: "Light & <gravity>" }),
    summary: 'A "summary"',
    cover: null,
    pinned: false,
    wordCount: 400,
  };
  const text = {
    title: "Blog",
    description: "About",
    category: () => "News",
    author: () => "Roman Pochtman",
  };

  it("escapes XML", () => {
    expect(xmlEscape(`<a href="x">&'</a>`)).toBe("&lt;a href=&quot;x&quot;&gt;&amp;&apos;&lt;/a&gt;");
  });

  it("builds an RSS feed whose items link to the posts", () => {
    const xml = buildRssFeed([card], "en", text);
    expect(xml).toContain("<title>Light &amp; &lt;gravity&gt;</title>");
    expect(xml).toContain(`<link>${SITE.baseUrl}/blog/light-bends</link>`);
    expect(xml).toContain(`<atom:link href="${SITE.baseUrl}/blog/feed.xml" rel="self"`);
    expect(xml).toContain("<dc:creator>Roman Pochtman</dc:creator>");
    expect(xml).toContain("<pubDate>Tue, 01 Dec 2026 10:00:00 GMT</pubDate>");
  });

  it("links a post shown in English from the Hebrew feed to its English page", () => {
    const xml = buildRssFeed([card], "he", text);
    expect(xml).toContain(`<link>${SITE.baseUrl}/blog/light-bends</link>`);
    expect(xml).toContain(`href="${SITE.baseUrl}/he/blog/feed.xml"`);
  });

  it("puts only news from the last 48 hours in the news sitemap", () => {
    const now = new Date("2026-12-02T10:00:00.000Z").getTime();
    const xml = buildNewsSitemap(
      [
        row({ slug: "fresh" }),
        row({ slug: "fresh", locale: "he" }),
        row({ slug: "welcome", category: "updates" }),
        row({ slug: "old", publishedAt: "2026-11-20T10:00:00.000Z" }),
        row({ slug: "future", publishedAt: "2026-12-03T10:00:00.000Z" }),
      ],
      now,
    );
    expect(xml).toContain(`<loc>${SITE.baseUrl}/blog/fresh</loc>`);
    expect(xml).toContain(`<loc>${SITE.baseUrl}/he/blog/fresh</loc>`);
    expect(xml).toContain("<news:language>he</news:language>");
    expect(xml).toContain(`<news:name>${SITE.name}</news:name>`);
    expect(xml).not.toContain("/blog/old");
    expect(xml).not.toContain("/blog/future");
    expect(xml).not.toContain("/blog/welcome");
  });
});
