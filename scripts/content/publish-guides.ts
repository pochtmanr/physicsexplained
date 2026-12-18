// scripts/content/publish-guides.ts
// Sync the figure guides (lib/content/figure-guides.ts) and their wording
// (messages/<locale>/scenes.json, under <scene>.guide) into the Supabase
// tables figure_guides and figure_guide_strings, for clients that do not
// carry the web bundle (the iOS app).
//
// Usage:
//   pnpm content:publish-guides
//   pnpm content:publish-guides --dry-run          # builds every row, no DB writes
//   pnpm content:publish-guides --only FreeFallScene
//   pnpm content:publish-guides --locale he
import "dotenv/config";
import { readFileSync } from "node:fs";
import path from "node:path";
import fg from "fast-glob";
import { getServiceClient } from "@/lib/supabase-server";
import { figureGuideComponents, getFigureGuide } from "@/lib/content/figure-guides";
import { guideStrings, guideStructure } from "@/lib/content/figure-guide-rows";

const ROOT = path.resolve(__dirname, "..", "..");

function arg(name: string): string | null {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : null;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const only = arg("--only");
  const localeFilter = arg("--locale");

  const scenes = figureGuideComponents().filter((id) => !only || id === only);
  if (scenes.length === 0) {
    console.error("no matching guide found");
    process.exit(1);
  }

  const locales = fg
    .sync("messages/*/scenes.json", { cwd: ROOT })
    .map((file) => ({ locale: file.split("/")[1], file }))
    .filter((l) => !localeFilter || l.locale === localeFilter)
    .map((l) => ({
      locale: l.locale,
      scenes: JSON.parse(readFileSync(path.join(ROOT, l.file), "utf8")) as Record<string, unknown>,
    }));

  // Build every row before the first write, so a missing string stops the
  // run with nothing half-published.
  const now = new Date().toISOString();
  const structureRows = [];
  const stringRows = [];
  const untranslated: string[] = [];
  for (const id of scenes) {
    const guide = getFigureGuide(id)!;
    structureRows.push({ scene_id: id, structure: guideStructure(guide), updated_at: now });
    for (const l of locales) {
      const strings = guideStrings(guide, l.scenes);
      if (strings === null) {
        untranslated.push(`${id} (${l.locale})`);
        continue;
      }
      stringRows.push({ scene_id: id, locale: l.locale, strings, updated_at: now });
    }
  }

  if (untranslated.length > 0) {
    console.warn(`no wording, skipped: ${untranslated.join(", ")}`);
  }

  if (!dryRun) {
    const db = getServiceClient();
    const { error: gErr } = await db.from("figure_guides").upsert(structureRows);
    if (gErr) throw gErr;
    const { error: sErr } = await db.from("figure_guide_strings").upsert(stringRows);
    if (sErr) throw sErr;

    // A full run also removes guides that left the registry; their strings
    // go with them (on delete cascade).
    if (!only && !localeFilter) {
      const { data: live, error: lErr } = await db.from("figure_guides").select("scene_id");
      if (lErr) throw lErr;
      const stale = (live ?? []).map((r) => r.scene_id as string).filter((id) => !scenes.includes(id));
      if (stale.length > 0) {
        const { error: dErr } = await db.from("figure_guides").delete().in("scene_id", stale);
        if (dErr) throw dErr;
        console.log(`removed: ${stale.join(", ")}`);
      }
    }
  }

  console.log(
    `${dryRun ? "[dry] " : ""}done: ${structureRows.length} guides, ${stringRows.length} string rows`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
