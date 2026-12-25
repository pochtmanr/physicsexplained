import type { Locale } from "@/i18n/config";
import type { BranchTopicSeo } from "./types";
import { classicalMechanicsSeo } from "./classical-mechanics";
import { electromagnetismSeo } from "./electromagnetism";
import { relativitySeo } from "./relativity";
import { thermodynamicsSeo } from "./thermodynamics";
import { quantumSeo } from "./quantum";

export type { TopicSeo, BranchTopicSeo } from "./types";

/** One file per branch, so branches can be written side by side. */
export const TOPIC_SEO: Record<string, BranchTopicSeo> = {
  "classical-mechanics": classicalMechanicsSeo,
  electromagnetism: electromagnetismSeo,
  relativity: relativitySeo,
  thermodynamics: thermodynamicsSeo,
  quantum: quantumSeo,
};

/** The hand-written search title and description of `branch/topic`, if any. */
export function getTopicSeo(
  slug: string,
  locale: string,
): { seoTitle?: string; seoDescription?: string } {
  const [branch, topic] = slug.split("/");
  const seo = TOPIC_SEO[branch]?.[topic];
  if (!seo) return {};
  return {
    seoTitle: seo.title[locale as Locale],
    seoDescription: seo.description[locale as Locale],
  };
}
