import { describe, expect, it, vi } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

vi.mock("server-only", () => ({}));

import { blocksToMarkdown } from "@/lib/content/markdown";
import { termArticleMarkdown } from "@/lib/content/term-article-markdown";
import { getTermArticle, termArticleSlugs } from "@/lib/content/term-articles";
import { standaloneBlocks } from "@/lib/mcp/references";
import { parseMdx } from "@/scripts/content/parse-mdx";

// What must not reach a conversation: labels that mean something only beside
// the page's own numbering, editor's notes, component names, empty links.
const LEFTOVER = /FIG\.\s?\d|EQ\.\s?\d|(?<!§)§(?!§)|money shot|\[\s*\]\(|\b[A-Z][A-Za-z]+Scene\b|(?:^|[\s(])איור(?:ים)? \d/gim;
const leftovers = (markdown: string) =>
  [...markdown.replace(/https?:\/\/[^\s)]+/g, "").matchAll(LEFTOVER)].map((m) => m[0]);

const TOPICS = path.join(process.cwd(), "app/[locale]/(topics)");
const pages = readdirSync(TOPICS, { recursive: true, encoding: "utf8" }).filter((f) => /content\.(en|he)\.mdx$/.test(f));

describe("articles as the connector prints them", () => {
  it("covers the catalogue", () => {
    expect(pages.length).toBeGreaterThan(200);
    expect(termArticleSlugs().length).toBeGreaterThan(150);
  });

  it("leave nothing of the page's numbering in a topic", () => {
    const bad = pages.flatMap((file) => {
      const locale = file.endsWith("he.mdx") ? "he" : "en";
      const topic = path.dirname(file);
      const { blocks } = parseMdx(readFileSync(path.join(TOPICS, file), "utf8"));
      const found = leftovers(blocksToMarkdown(standaloneBlocks(blocks, topic, locale), { baseUrl: "https://physics.it.com" }));
      return found.length > 0 ? [`${file}: ${found.join(" ")}`] : [];
    });
    expect(bad).toEqual([]);
  });

  it("leave nothing of it in a dictionary article", () => {
    const bad = termArticleSlugs().flatMap((slug) =>
      (["en", "he"] as const).flatMap((locale) => {
        const text = termArticleMarkdown(getTermArticle(slug)!, { baseUrl: "https://physics.it.com" }, locale, undefined, (blocks) =>
          standaloneBlocks(blocks, `dictionary/${slug}`, locale),
        ).join("\n\n");
        const found = leftovers(text);
        return found.length > 0 ? [`${slug} ${locale}: ${found.join(" ")}`] : [];
      }),
    );
    expect(bad).toEqual([]);
  });
});
