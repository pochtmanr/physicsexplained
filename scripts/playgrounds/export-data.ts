import { FILTER_THRESHOLD, MIN_RATINGS, PLAYGROUND_LIST } from "@/lib/content/playgrounds";
import { PLAYGROUND_PAGES } from "@/lib/content/playground-pages";
import { getBranch, getTopic } from "@/lib/content/branches";
import { isPublished } from "@/lib/seo/published";
import { toTitleCase } from "@/lib/seo/title";

/** Where the iOS app reads the catalogue from. */
export const IOS_CATALOGUE = "ios/PhysicsPackages/Sources/PXScenes/Resources/playgrounds.json";

/** The catalogue and the English page text, as the iOS app shows them. */
export function iosCatalogue(): string {
  const playgrounds = PLAYGROUND_LIST.map((info) => {
    const page = PLAYGROUND_PAGES[info.slug];
    return {
      slug: info.slug,
      branch: info.branch,
      branchTitle: toTitleCase(getBranch(info.branch)?.title ?? info.branch),
      is3D: info.is3D,
      featured: info.featured ?? null,
      added: info.added,
      tagline: page.tagline.en,
      line: page.line.en,
      summary: page.summary.en,
      tries: page.tries.map((t) => ({ id: t.id, title: t.title.en, text: t.text.en })),
      how: page.how.map((h) => ({ title: h.title.en, text: h.text.en })),
      topics: info.topics
        .filter((ref) => isPublished("topic", `${ref.branch}/${ref.topic}`))
        .map((ref) => ({
          path: `/${ref.branch}/${ref.topic}`,
          title: toTitleCase(getTopic(ref.branch, ref.topic)?.title ?? ref.topic),
        })),
      terms: info.terms.map((t) => ({ path: `/dictionary/${t.slug}`, title: t.en })),
    };
  });
  return `${JSON.stringify({ filterThreshold: FILTER_THRESHOLD, minRatings: MIN_RATINGS, playgrounds }, null, 2)}\n`;
}
