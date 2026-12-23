// scripts/content/publish-seeds.ts
// Publishes dictionary-term and physicist seed JSON into `content_entries`.
//
// Why this exists: topic pages are published from MDX via `content:publish`,
// but glossary/physicist entries were originally authored straight into the
// database — their MDX sources never lived in this repo. New entries are now
// declared as JSON seeds in `content/seeds/*.json` so that content sessions
// can stay database-free and a single integration step performs the upserts.
//
// Usage:
//   DOTENV_CONFIG_PATH=.env.local pnpm content:publish-seeds            # upsert all seeds
//   DOTENV_CONFIG_PATH=.env.local pnpm content:publish-seeds --dry-run  # parse + report only
//   … pnpm content:publish-seeds --only quantum-module-2                # one seed, every language
//
// A seed file may set a top-level "locale" (default "en"), e.g. "he" for a
// hand-written Hebrew companion file carrying the same slugs.
//
// Seed file shape (content/seeds/<name>.json):
// {
//   "glossary": [{
//     "slug": "event-horizon", "title": "Event horizon",
//     "subtitle": "one-sentence definition shown under the term",
//     "definition": ["paragraph 1", "paragraph 2"],
//     "history": "optional — paragraphs separated by \n\n",
//     "category": "concept" | "instrument" | "unit" | "phenomenon",
//     "relatedPhysicists": ["stephen-hawking"],
//     "relatedTopics": [{ "branchSlug": "relativity", "topicSlug": "the-event-horizon" }],
//     "visualization": "optional-scene-key"
//   }],
//   "physicists": [{
//     "slug": "karl-schwarzschild", "name": "Karl Schwarzschild",
//     "subtitle": "epithet line", "born": "1873", "died": "1916",
//     "nationality": "German",
//     "bio": ["paragraph 1", "paragraph 2"],
//     "contributions": ["…"], "majorWorks": [{ "title": "…", "year": "1916", "description": "…" }],
//     "relatedTopics": [{ "branchSlug": "relativity", "topicSlug": "the-schwarzschild-metric" }]
//   }]
// }
import "dotenv/config";
import { readFileSync } from "node:fs";
import path from "node:path";
import fg from "fast-glob";
import { getServiceClient } from "@/lib/supabase-server";
import { seedRows, type SeedFile, type SeedRow } from "@/lib/content/seed-rows";

const ROOT = path.resolve(__dirname, "..", "..");

async function main() {
  const argv = process.argv.slice(2);
  const args = new Set(argv);
  const dryRun = args.has("--dry-run");
  const force = args.has("--force");

  // --only quantum-module-2 takes that seed and its companions (….he.json).
  const onlyAt = argv.indexOf("--only");
  const only = onlyAt === -1 ? null : argv[onlyAt + 1];
  if (onlyAt !== -1 && (!only || only.startsWith("--"))) {
    console.error("--only needs a seed name, for example --only quantum-module-2");
    process.exit(1);
  }

  const files = fg
    .sync("content/seeds/*.json", { cwd: ROOT })
    .filter((f) => !only || path.basename(f).split(".")[0] === only);
  if (files.length === 0) {
    console.error("no matching seed files under content/seeds/");
    process.exit(1);
  }

  const rows: SeedRow[] = [];
  const seen = new Set<string>();
  for (const file of files) {
    const seedFile = JSON.parse(readFileSync(path.join(ROOT, file), "utf8")) as SeedFile;
    rows.push(...seedRows(seedFile));
  }
  for (const row of rows) {
    const key = `${row.kind}/${row.slug}/${row.locale}`;
    if (seen.has(key)) {
      console.error(`duplicate seed across files: ${key}`);
      process.exit(1);
    }
    seen.add(key);
  }

  if (dryRun) {
    for (const row of rows) {
      console.log(`[dry] ${row.locale} ${row.kind} ${row.slug} title="${row.title}" blocks=${row.blocks.length}`);
    }
    console.log(`\n${rows.length} seed rows parsed OK`);
    return;
  }

  const client = getServiceClient();
  const stats = { added: 0, updated: 0, unchanged: 0 };

  for (const row of rows) {
    const { data: existing, error: selectErr } = await client
      .from("content_entries")
      .select("source_hash, meta")
      .eq("kind", row.kind).eq("slug", row.slug).eq("locale", row.locale)
      .maybeSingle();
    if (selectErr) throw selectErr;

    if (!force && existing?.source_hash === row.source_hash) {
      stats.unchanged++;
      console.log(`  unchanged ${row.kind} ${row.slug}`);
      continue;
    }

    // Merge into the existing meta so keys owned by other pipelines
    // (sameAs backfill, seoTitle/seoDescription, createdAt, …) survive
    // republish; seed-owned keys win on conflict.
    const meta = {
      ...((existing?.meta as Record<string, unknown> | null) ?? {}),
      ...row.meta,
    };

    const { error: upsertErr } = await client
      .from("content_entries")
      .upsert({ ...row, meta, updated_at: new Date().toISOString() });
    if (upsertErr) throw upsertErr;

    if (existing) { stats.updated++; console.log(`  updated   ${row.kind} ${row.slug}`); }
    else          { stats.added++;   console.log(`  added     ${row.kind} ${row.slug}`); }
  }

  console.log(`\ndone: ${stats.added} added, ${stats.updated} updated, ${stats.unchanged} unchanged`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
