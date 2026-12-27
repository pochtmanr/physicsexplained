import "server-only";
import { getTranslations } from "next-intl/server";
import { getBranch, getTopic } from "@/lib/content/branches";
import { PLAYGROUND_LIST, type PlaygroundInfo } from "@/lib/content/playgrounds";
import { PLAYGROUND_PAGES, textIn } from "@/lib/content/playground-pages";
import { isPublished } from "@/lib/seo/published";
import { toTitleCase } from "@/lib/seo/title";
import type { PlaygroundCardData } from "./playground-card-data";
import { stateQuery } from "./state-query";

/** What the cards, the popup and the page show of one playground, in one language. */
export async function playgroundCard(info: PlaygroundInfo, locale: string): Promise<PlaygroundCardData> {
  const t = await getTranslations({ locale });
  const page = PLAYGROUND_PAGES[info.slug];
  const branches = t.raw("home.branches.items") as Record<string, { title?: string } | undefined>;
  const topics = t.raw("home.topics.items") as Record<string, { title?: string } | undefined>;

  const branchLabel = branches[info.branch]?.title ?? getBranch(info.branch)?.title ?? info.branch;
  // Registry titles are in capitals; the English ones read better in title case.
  const readable = (title: string) => (locale === "en" ? toTitleCase(title) : title);

  return {
    slug: info.slug,
    title: t(`play.${info.slug}.title`),
    tagline: textIn(page.tagline, locale),
    line: textIn(page.line, locale),
    summary: textIn(page.summary, locale),
    branch: info.branch,
    branchLabel: readable(branchLabel),
    is3D: info.is3D,
    featured: info.featured,
    added: info.added,
    image: info.image,
    focus: info.focus,
    tries: page.tries.map((item) => ({
      id: item.id,
      title: textIn(item.title, locale),
      text: textIn(item.text, locale),
      href: `/play/${info.slug}/run?${stateQuery(info.slug, item.state)}`,
    })),
    topics: info.topics
      .filter((ref) => isPublished("topic", `${ref.branch}/${ref.topic}`))
      .map((ref) => {
        const own = topics[ref.topic]?.title;
        // Without a title in this language: the English one, never in capitals.
        const title = own ? readable(own) : toTitleCase(getTopic(ref.branch, ref.topic)?.title ?? ref.topic);
        return { href: `/${ref.branch}/${ref.topic}`, title };
      }),
    terms: info.terms.map((term) => ({ href: `/dictionary/${term.slug}`, title: textIn(term, locale) })),
  };
}

export function playgroundCards(locale: string): Promise<PlaygroundCardData[]> {
  return Promise.all(PLAYGROUND_LIST.map((info) => playgroundCard(info, locale)));
}
