// scripts/content/publish-term-articles.ts
// Sync the full dictionary articles (lib/content/term-articles/*.ts) into the
// Supabase table term_articles, one row per term and locale, for clients that
// do not carry the web bundle (the iOS app). The website keeps reading the
// TypeScript files; this table is a copy.
//
// Usage:
//   pnpm content:publish-term-articles
//   pnpm content:publish-term-articles --dry-run      # builds every row, no DB writes
//   pnpm content:publish-term-articles --only telescope
//   pnpm content:publish-term-articles --locale he
import "dotenv/config";
import { readFileSync } from "node:fs";
import path from "node:path";
import { locales } from "@/i18n/config";
import { getServiceClient } from "@/lib/supabase-server";
import { getTermArticle, termArticleSlugs } from "@/lib/content/term-articles";
import { termArticleLabels, termArticleRow } from "@/lib/content/term-article-rows";

const ROOT = path.resolve(__dirname, "..", "..");

function arg(name: string): string | null {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : null;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const only = arg("--only");
  const localeFilter = arg("--locale");

  const slugs = termArticleSlugs().filter((slug) => !only || slug === only);
  if (slugs.length === 0) {
    console.error("no matching article found");
    process.exit(1);
  }
  const targets = locales.filter((l) => !localeFilter || l === localeFilter);

  // Build every row before the first write, so a missing label stops the run
  // with nothing half-published.
  const now = new Date().toISOString();
  const rows = [];
  for (const locale of targets) {
    const common = JSON.parse(readFileSync(path.join(ROOT, "messages", locale, "common.json"), "utf8"));
    const labels = termArticleLabels(common);
    if (!labels) throw new Error(`messages/${locale}/common.json lacks a dictionary section label`);
    for (const slug of slugs) {
      const body = termArticleRow(getTermArticle(slug)!, locale, labels);
      rows.push({ slug, locale, body, updated_at: now });
    }
  }

  if (!dryRun) {
    const db = getServiceClient();
    // In parts: one statement with every article (about 9 MB) runs into the
    // database's statement timeout.
    const CHUNK = 40;
    for (let i = 0; i < rows.length; i += CHUNK) {
      const { error } = await db.from("term_articles").upsert(rows.slice(i, i + CHUNK));
      if (error) throw error;
    }

    // A full run also removes articles that left the registry.
    if (!only && !localeFilter) {
      const { data: live, error: lErr } = await db.from("term_articles").select("slug");
      if (lErr) throw lErr;
      const stale = [...new Set((live ?? []).map((r) => r.slug as string))].filter(
        (slug) => !slugs.includes(slug),
      );
      if (stale.length > 0) {
        const { error: dErr } = await db.from("term_articles").delete().in("slug", stale);
        if (dErr) throw dErr;
        console.log(`removed: ${stale.join(", ")}`);
      }
    }
  }

  const bytes = rows.reduce((n, r) => n + JSON.stringify(r.body).length, 0);
  console.log(
    `${dryRun ? "[dry] " : ""}done: ${rows.length} rows (${slugs.length} articles × ${targets.length} locales, ${Math.round(bytes / 1024)} KB)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
