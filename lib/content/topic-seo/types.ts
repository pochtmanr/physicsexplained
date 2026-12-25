import type { Locale } from "@/i18n/config";

/**
 * What a topic page shows in search results, written by hand per language.
 * A language left out falls back to the automatic title and the subtitle.
 *
 * - `title`: at most 60 characters, leading with the words people search for.
 *   Used as written, with no site name added.
 * - `description`: 120 to 158 characters, opening with a plain statement of
 *   what the thing is.
 */
export interface TopicSeo {
  title: Partial<Record<Locale, string>>;
  description: Partial<Record<Locale, string>>;
}

/** Keyed by topic slug within one branch. */
export type BranchTopicSeo = Record<string, TopicSeo>;
