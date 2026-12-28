import "server-only";
import { getTranslations } from "next-intl/server";
import { getBranch } from "@/lib/content/branches";
import { BLOG_CATEGORIES, type BlogCategory } from "@/lib/blog/types";
import type { PostCardLabels } from "./post-card";

/** The words every post card needs, in `locale`. */
export async function postCardLabels(locale: string): Promise<PostCardLabels> {
  const t = await getTranslations({ locale, namespace: "blog" });
  return {
    category: Object.fromEntries(
      BLOG_CATEGORIES.map((c) => [c, t(`categories.${c}.label`)]),
    ) as Record<BlogCategory, string>,
    minutes: (count) => t("card.minutes", { count }),
    english: t("card.english"),
  };
}

/** A branch's name in `locale`, in sentence case; null for a slug that is not a branch. */
export async function branchName(slug: string, locale: string): Promise<string | null> {
  const branch = getBranch(slug);
  if (!branch) return null;
  const t = await getTranslations({ locale, namespace: "home.branches" });
  const items = t.raw("items") as Record<string, { title?: string } | undefined>;
  const title = items[slug]?.title ?? branch.title;
  const lower = title.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
