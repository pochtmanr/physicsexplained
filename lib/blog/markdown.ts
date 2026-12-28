import "server-only";
import { getTranslations } from "next-intl/server";
import { defaultLocale } from "@/i18n/config";
import { blocksToMarkdown } from "@/lib/content/markdown";
import { SITE } from "@/lib/seo/config";
import { readingMinutes } from "./text";
import { formatBlogDate, wasUpdated } from "./format";
import { blogPath } from "./paths";
import { getBlogIndex, getPost } from "./queries";
import { BLOG_SLUG } from "./types";

// The blog as plain Markdown for AI agents: /blog.md lists every post,
// /blog/<slug>.md is one post (app/md/[...path]/route.ts).

/** One post, or null when there is no such post in `locale`. */
export async function blogPostMarkdown(slug: string, locale: string): Promise<string | null> {
  const page = BLOG_SLUG.test(slug) ? await getPost(slug, locale) : null;
  if (!page) return null;
  const { post } = page;
  const t = await getTranslations({ locale, namespace: "blog" });
  const details = [
    t("post.published", { date: formatBlogDate(post.publishedAt, locale) }),
    t("card.minutes", { count: readingMinutes(post.wordCount) }),
    t(`categories.${post.category}.label`),
  ];
  if (wasUpdated(post.publishedAt, post.updatedAt)) {
    details.push(t("post.updated", { date: formatBlogDate(post.updatedAt, locale) }));
  }
  const parts = [`# ${post.title}`, details.join(" · ")];
  if (post.summary) parts.push(post.summary);
  if (post.correction) parts.push(`> **${t("post.correction")}:** ${post.correction}`);
  const body = blocksToMarkdown(post.blocks, { baseUrl: SITE.baseUrl });
  if (body) parts.push(body);
  if (post.sources.length > 0) {
    parts.push(
      [`## ${t("post.sources")}`, "", ...post.sources.map((s) => `- [${s.title}](${s.url})${s.publisher ? `, ${s.publisher}` : ""}`)].join("\n"),
    );
  }
  parts.push(`---\n\n${t("markdown.source")}: ${SITE.localizedUrl(blogPath.post(post.slug), locale)}`);
  return parts.join("\n\n") + "\n";
}

/** The list of every post, newest first. English only, like the other lists. */
export async function blogIndexMarkdown(): Promise<string> {
  const [t, index] = await Promise.all([
    getTranslations({ locale: defaultLocale, namespace: "blog" }),
    getBlogIndex(),
  ]);
  const posts = index.filter((row) => row.locale === defaultLocale);
  const lines = posts.map(
    (row) =>
      `- [${row.title}](${SITE.buildUrl(blogPath.post(row.slug))}.md) (${row.publishedAt.slice(0, 10)}, ${t(`categories.${row.category}.label`)})`,
  );
  return (
    [
      `# ${t("feedTitle")}`,
      t("subtitle"),
      t("markdown.indexIntro"),
      lines.length > 0 ? lines.join("\n") : t("empty"),
      `---\n\n${t("markdown.source")}: ${SITE.buildUrl("/blog")}`,
    ].join("\n\n") + "\n"
  );
}
