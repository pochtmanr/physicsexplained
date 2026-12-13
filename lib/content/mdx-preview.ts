import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseMdx, type ParsedDoc } from "@/scripts/content/parse-mdx";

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
