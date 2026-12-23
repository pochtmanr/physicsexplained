import "server-only";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { parseMdx, type ParsedDoc } from "@/scripts/content/parse-mdx";
import { seedRows, type SeedFile, type SeedRow } from "./seed-rows";

/** Parses a topic's MDX from the working tree, or null if it has none in this language. */
export async function loadTopicPreview(slug: string, locale: string): Promise<ParsedDoc | null> {
  const file = path.join(
    process.cwd(),
    "app/[locale]/(topics)",
    slug,
    `content.${locale}.mdx`,
  );
  let source: string;
  try {
    source = await readFile(file, "utf8");
  } catch {
    return null;
  }
  return parseMdx(source);
}

/** Seed rows of one kind and language, for entries that are not published yet. */
export async function loadSeedPreviews(kind: string, locale: string): Promise<SeedRow[]> {
  const dir = path.join(process.cwd(), "content/seeds");
  const files = (await readdir(dir)).filter((f) => f.endsWith(".json"));
  const rows = await Promise.all(
    files.map(async (f) => seedRows(JSON.parse(await readFile(path.join(dir, f), "utf8")) as SeedFile)),
  );
  return rows.flat().filter((r) => r.kind === kind && r.locale === locale);
}
