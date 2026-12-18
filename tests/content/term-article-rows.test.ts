import { vi } from "vitest";

vi.hoisted(() => {
  process.env.NEXT_PUBLIC_SUPABASE_URL ??= "https://example.supabase.co";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??= "anon-test-key";
});

import { describe, expect, it } from "vitest";
import en from "@/messages/en/common.json";
import he from "@/messages/he/common.json";
import type { Block } from "@/lib/content/blocks";
import { getTermArticle, termArticleSlugs } from "@/lib/content/term-articles";
import { termArticleLabels, termArticleRow } from "@/lib/content/term-article-rows";

/** The block types the iOS app decodes (PXModel `Block`). */
const APP_BLOCKS = new Set(["section", "heading", "paragraph", "equation", "figure", "callout", "list", "table"]);

function blockTypes(blocks: readonly Block[]): string[] {
  return blocks.flatMap((b) =>
    "children" in b ? [b.type, ...blockTypes(b.children)] : [b.type],
  );
}

describe("published term article rows", () => {
  const sources = { en, he } as const;

  it("finds every section name in both languages", () => {
    for (const common of Object.values(sources)) {
      expect(termArticleLabels(common)).not.toBeNull();
    }
    expect(termArticleLabels({ pages: { dictionary: {} } })).toBeNull();
  });

  it("builds every article in every language from blocks the app can read", () => {
    for (const [locale, common] of Object.entries(sources) as ["en" | "he", unknown][]) {
      const labels = termArticleLabels(common)!;
      for (const slug of termArticleSlugs()) {
        const row = termArticleRow(getTermArticle(slug)!, locale, labels);
        const parts = [...row.definition, ...row.sections.flatMap((s) => s.parts)];
        expect(parts.length, slug).toBeGreaterThan(0);
        for (const part of parts) {
          if (part.kind === "blocks") {
            for (const type of blockTypes(part.blocks)) expect(APP_BLOCKS.has(type), `${slug}: ${type}`).toBe(true);
          } else {
            expect(part.index, slug).toBeGreaterThanOrEqual(0);
          }
        }
        expect(row.table.block.rows.length, slug).toBeGreaterThan(0);
        expect(row.timeline.length, slug).toBeGreaterThanOrEqual(4);
        expect(row.questions.length, slug).toBeGreaterThanOrEqual(3);
        // Survives a trip through JSON unchanged: nothing a jsonb column drops.
        expect(JSON.parse(JSON.stringify(row))).toEqual(row);
      }
    }
  });

  it("numbers figures and resolves formula topics", () => {
    const row = termArticleRow(getTermArticle("telescope")!, "en", termArticleLabels(en)!);
    const figures = [...row.definition, ...row.sections.flatMap((s) => s.parts)]
      .flatMap((p) => (p.kind === "blocks" ? p.blocks : []))
      .filter((b) => b.type === "figure");
    expect(figures[0]?.type === "figure" && figures[0].caption?.startsWith("FIG.1 — ")).toBe(true);
    for (const f of row.formulas) {
      if (f.topic) expect(f.topic.title.length).toBeGreaterThan(0);
    }
  });
});
