import { readFile } from "node:fs/promises";
import path from "node:path";
import { getTranslations } from "next-intl/server";
import { getTrainGroups, type TrainGroup } from "./catalogue";

const EXCERPT_CHARS = 150;
const excerpts = new Map<string, Promise<string | undefined>>();

/** The opening of a statement, cut at a word, with an ellipsis when cut. */
export function excerptOf(statement: string, max = EXCERPT_CHARS): string {
  const text = statement.replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,.;:(—-]+$/, "")}…`;
}

function readExcerpt(locale: string, branchSlug: string, topicSlug: string, id: string) {
  const key = `${locale}/${id}`;
  let hit = excerpts.get(key);
  if (!hit) {
    const file = path.join(process.cwd(), "messages", locale, "problems", branchSlug, topicSlug, `${id}.json`);
    hit = readFile(file, "utf8")
      .then((raw) => {
        const statement = (JSON.parse(raw) as { statement?: string }).statement;
        return statement ? excerptOf(statement) : undefined;
      })
      // Problem texts exist in some languages only: then the card goes without.
      .catch(() => undefined);
    excerpts.set(key, hit);
  }
  return hit;
}

/**
 * The training groups with topic titles in `locale`, where a translation
 * exists, and each problem's opening line where its text does.
 */
export async function getLocalizedTrainGroups(locale: string): Promise<TrainGroup[]> {
  const t = await getTranslations({ locale, namespace: "home.topics" });
  const items = t.raw("items") as Record<string, { title?: string } | undefined>;
  return Promise.all(
    getTrainGroups().map(async (g) => ({
      ...g,
      topicTitle: items[g.topicSlug]?.title ?? g.topicTitle,
      problems: await Promise.all(
        g.problems.map(async (p) => ({
          ...p,
          excerpt: await readExcerpt(locale, g.branchSlug, g.topicSlug, p.id),
        })),
      ),
    })),
  );
}
