// Builder for /llms-dictionary.txt: every full dictionary article as plain
// Markdown in one file. It sits beside /llms-full.txt (the essays) because the
// two together would pass 4 MB, more than many fetchers read.

import type { ContentEntry } from "@/lib/content/fetch";
import { entryToMarkdown } from "@/lib/content/markdown";
import { termArticleMarkdown } from "@/lib/content/term-article-markdown";
import { getTermArticle, termArticleSlugs } from "@/lib/content/term-articles";
import { isPublished } from "@/lib/seo/published";
import { SITE } from "@/lib/seo/config";

/** `entries` are the English dictionary rows; only their titles and one-line definitions are used. */
export function buildLlmsDictionary(entries: readonly ContentEntry[]): string {
  const bySlug = new Map(entries.map((e) => [e.slug, e]));
  const documents = termArticleSlugs()
    .flatMap((slug) => {
      const entry = bySlug.get(slug);
      const article = getTermArticle(slug);
      return entry && article && isPublished("glossary", slug) ? [{ entry, article }] : [];
    })
    .sort((a, b) => a.entry.title.localeCompare(b.entry.title, "en", { sensitivity: "base" }))
    .map(({ entry, article }) =>
      entryToMarkdown(
        { ...entry, blocks: [] },
        {
          baseUrl: SITE.baseUrl,
          url: SITE.buildUrl(`/dictionary/${entry.slug}`),
          sections: termArticleMarkdown(article, { baseUrl: SITE.baseUrl }),
        },
      ),
    );

  const header = `# ${SITE.name} — dictionary articles\n\n> ${SITE.tagline}\n\nEvery full dictionary article on ${SITE.baseUrl} (${documents.length} terms), as plain Markdown, in alphabetical order. Canonical HTML pages are linked in each document's Source footer. The essays are in ${SITE.baseUrl}/llms-full.txt; see ${SITE.baseUrl}/llms.txt for the index.\n`;

  return [header, ...documents].join("\n\n---\n\n");
}
