import { renderToStaticMarkup } from "react-dom/server";
import { createTranslator } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PostView } from "@/components/blog/post-view";
import { blogPostMarkdown } from "@/lib/blog/markdown";
import { toPost } from "@/lib/blog/rows";
import { formatBlogDate } from "@/lib/blog/format";
import en from "@/messages/en/blog.json";
import he from "@/messages/he/blog.json";

vi.mock("@/components/blog/discussion", () => ({ BlogDiscussion: () => <section id="comments" /> }));
afterEach(() => vi.unstubAllEnvs());
vi.mock("server-only", () => ({}));
vi.mock("@/i18n/navigation", () => ({ Link: "a" }));
vi.mock("@/components/blog/labels", () => ({ postCardLabels: async () => ({}) }));
vi.mock("@/components/blog/post-body", () => ({ PostBody: () => null }));
vi.mock("@/components/blog/post-card", () => ({ PostCard: () => null }));
vi.mock("@/components/layout/article-layout", () => ({ ArticleLayout: "article" }));
vi.mock("@/components/export/export-menu", () => ({ ExportMenu: () => null }));
vi.mock("@/components/saved/save-button", () => ({ SaveButton: () => null }));
vi.mock("@/components/layout/callout", () => ({ Callout: "aside" }));
vi.mock("@/lib/content/fetch", () => ({ getContentEntriesBySlug: async () => [] }));
vi.mock("@/lib/blog/queries", () => ({ getBlogIndex: async () => [], getPost: async () => ({ post }) }));
vi.mock("next-intl/server", () => ({ getTranslations: async () => translate }));

const post = toPost({
  id: "p", slug: "swing", locale: "en", title: "Swing", category: "updates", author: "roman-pochtman",
  published_at: "2026-12-01T10:00:00Z", updated_at: "2026-12-04T10:00:00Z", word_count: 400,
  cover: { src: "/test.jpg", alt: "Pendulum", width: 1200, height: 630, credit: "Lab archive" },
  correction: "Revised length",
})!;
let translate = createTranslator({ locale: "en", messages: en });

describe.each(["en", "he"] as const)("blog attribution (%s)", (locale) => {
  it("keeps the author in linked structured data only, including when previewing", async () => {
    translate = createTranslator({ locale, messages: locale === "he" ? he : en });
    vi.stubEnv("BLOG_COMMENTS_ENABLED", "1");
    for (const preview of [true, false]) {
      const html = renderToStaticMarkup(await PostView({ post: { ...post, locale }, locale, preview }));
      const doc = new DOMParser().parseFromString(html, "text/html");
      expect(!!doc.getElementById("comments")).toBe(!preview);
      const article = Array.from(doc.scripts).map(s => JSON.parse(s.textContent!)).find(s => s["@type"] === "BlogPosting");
      if (preview) expect(article).toBeUndefined();
      else expect(article.author).toMatchObject({ name: "Roman Pochtman", url: expect.stringMatching(/\/blog\/author\/roman-pochtman$/) });
      doc.querySelectorAll("script").forEach(s => s.remove());
      expect(doc.body.textContent).not.toContain("Roman Pochtman");
      expect(doc.querySelectorAll("header time")).toHaveLength(1);
      expect(doc.body.textContent?.split(formatBlogDate(post.publishedAt, locale))).toHaveLength(2);
      for (const value of ["Lab archive", "Revised length", formatBlogDate(post.updatedAt, locale)]) expect(doc.body.textContent).toContain(value);
    }
    const md = await blogPostMarkdown(post.slug, locale);
    expect(md).not.toContain("Roman Pochtman");
    expect(md).toContain(formatBlogDate(post.publishedAt, locale));
    expect(md).toContain(formatBlogDate(post.updatedAt, locale));
  });
});
