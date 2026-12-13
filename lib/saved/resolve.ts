// Turns saved keys into what a list needs to show them: a title, a line of
// context and a link, in the reader's language where the site has it.
import "server-only";
import { GENERATED_SCENE_META } from "@/lib/ask/scene-meta.generated";
import { BRANCHES, getBranch, getTopic } from "@/lib/content/branches";
import { getContentEntriesBySlug, type ContentKind } from "@/lib/content/fetch";
import { splitCaption } from "@/lib/content/figure-caption";
import { getPortrait } from "@/lib/content/physicist-portraits";
import { deriveProblemTitle, deriveTopicTitle } from "@/lib/content/problem-title";
import { getProblem } from "@/lib/content/problems";
import type { ProblemDifficulty } from "@/lib/content/types";
import { getEquationStringsForLocale } from "@/lib/problems/equation-strings";
import { figureIdFromTag, hrefForKey, type SavedKind } from "./keys";
import type { SavedEntry } from "./store";
import { isSaveable } from "./validate";

export interface SavedCard {
  key: string;
  kind: SavedKind;
  title: string;
  /** One line under the title: a subtitle, a definition, or where it is from. */
  subtitle: string | null;
  /** Small label beside the kind: branch, figure number… */
  context: string | null;
  /** Path without the locale. */
  href: string;
  /** A square picture, where the item has one (physicists). */
  image: string | null;
  /** Problems only. */
  difficulty: ProblemDifficulty | null;
  createdAt: string;
}

type Titles = Map<string, { title: string; subtitle: string | null }>;

async function titles(kind: ContentKind, slugs: string[], locale: string): Promise<Titles> {
  const map: Titles = new Map();
  if (slugs.length === 0) return map;
  try {
    for (const e of await getContentEntriesBySlug(kind, slugs, locale)) {
      map.set(e.slug, { title: e.title, subtitle: e.subtitle ?? null });
    }
  } catch (e) {
    // The list still renders, with titles from the registry.
    console.error("[saved] titles", kind, e);
  }
  return map;
}

/** Caption titles of numbered figures, by `branch/topic#n`. English. */
let figureTitles: Map<string, string> | null = null;
function figureTitle(id: string): string | null {
  if (!figureTitles) {
    figureTitles = new Map();
    for (const meta of Object.values(GENERATED_SCENE_META)) {
      const n = meta.figLabel ? figureIdFromTag(meta.figLabel) : null;
      if (!n || !meta.topicSlug) continue;
      const key = `${meta.topicSlug}#${n}`;
      if (!figureTitles.has(key)) figureTitles.set(key, splitCaption(meta.caption).title);
    }
  }
  return figureTitles.get(id)?.replace(/…$/, "") ?? null;
}

function branchOfTopic(topicSlug: string): string | null {
  return BRANCHES.find((b) => b.topics.some((t) => t.slug === topicSlug))?.slug ?? null;
}

/** The path of a problem's page, which sits under its topic. */
export function problemHref(problemId: string): string | null {
  const problem = getProblem(problemId);
  const branch = problem ? branchOfTopic(problem.primaryTopicSlug) : null;
  return problem && branch ? `/${branch}/${problem.primaryTopicSlug}/problems/${problem.id}` : null;
}

function titleCase(slug: string): string {
  return deriveTopicTitle(slug);
}

/**
 * Cards for `entries`, in the same order. Items that are no longer on the
 * site (an unpublished topic, a removed problem) are left out.
 */
export async function resolveSaved(
  entries: readonly SavedEntry[],
  locale: string,
): Promise<SavedCard[]> {
  const live = entries.filter((e) => isSaveable(e.key));
  const ids = (kind: SavedKind) => live.filter((e) => e.kind === kind).map((e) => e.id);
  const figureTopics = ids("figure").map((id) => id.split("#")[0]);

  const [topics, terms, physicists, equations] = await Promise.all([
    titles("topic", [...new Set([...ids("topic"), ...figureTopics])], locale),
    titles("glossary", ids("dictionary"), locale),
    titles("physicist", ids("physicist"), locale),
    Promise.all(
      ids("equation").map(async (slug) => {
        const strings =
          (await getEquationStringsForLocale(slug, locale).catch(() => null)) ??
          (locale === "en" ? null : await getEquationStringsForLocale(slug, "en").catch(() => null));
        return [slug, strings] as const;
      }),
    ).then((rows) => new Map(rows)),
  ]);

  const topicTitle = (id: string) => {
    const [branch, topic] = id.split("/");
    return topics.get(id)?.title ?? getTopic(branch, topic)?.title ?? titleCase(topic);
  };
  const branchTitle = (id: string) => getBranch(id.split("/")[0])?.title ?? null;

  return live.flatMap((e): SavedCard[] => {
    const base = {
      key: e.key,
      kind: e.kind,
      context: null,
      image: null,
      difficulty: null,
      createdAt: e.createdAt,
    };
    switch (e.kind) {
      case "topic":
        return [{
          ...base,
          title: topicTitle(e.id),
          subtitle: topics.get(e.id)?.subtitle ?? null,
          context: branchTitle(e.id),
          href: hrefForKey(e.key)!,
        }];
      case "figure": {
        const [topicId, n] = e.id.split("#");
        return [{
          ...base,
          title: figureTitle(e.id) ?? topicTitle(topicId),
          subtitle: topicTitle(topicId),
          context: `FIG.${n}`,
          href: hrefForKey(e.key)!,
        }];
      }
      case "dictionary":
        return [{
          ...base,
          title: terms.get(e.id)?.title ?? titleCase(e.id),
          subtitle: terms.get(e.id)?.subtitle ?? null,
          href: hrefForKey(e.key)!,
        }];
      case "physicist":
        return [{
          ...base,
          title: physicists.get(e.id)?.title ?? titleCase(e.id),
          subtitle: physicists.get(e.id)?.subtitle ?? null,
          image: getPortrait(e.id)?.src ?? null,
          href: hrefForKey(e.key)!,
        }];
      case "equation": {
        const strings = equations.get(e.id);
        return [{
          ...base,
          title: strings?.name ?? titleCase(e.id),
          subtitle: strings?.whatItSolves ?? null,
          href: hrefForKey(e.key)!,
        }];
      }
      case "problem": {
        const problem = getProblem(e.id);
        const href = problemHref(e.id);
        if (!problem || !href) return [];
        return [{
          ...base,
          title: deriveProblemTitle(problem.id, problem.primaryTopicSlug, problem.difficulty),
          subtitle: titleCase(problem.primaryTopicSlug),
          difficulty: problem.difficulty,
          href,
        }];
      }
    }
  });
}
