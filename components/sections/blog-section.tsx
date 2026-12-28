import { getLocale, getTranslations } from "next-intl/server";
import { postCardLabels } from "@/components/blog/labels";
import { PostCard } from "@/components/blog/post-card";
import { Newspaper } from "@/components/ui/icons";
import { BLOG_PATH } from "@/lib/blog/paths";
import { listPosts } from "@/lib/blog/queries";
import { IconTitle, SectionShell } from "./section-shell";
import { SeeAllCard } from "./see-all-card";

/** The three newest blog posts on the home page. Nothing at all until there is a post. */
export async function BlogSection() {
  const locale = await getLocale();
  const { cards, total } = await listPosts(locale, { limit: 3 });
  if (cards.length === 0) return null;
  const [t, labels] = await Promise.all([getTranslations("blog"), postCardLabels(locale)]);

  return (
    <SectionShell id="blog" title={<IconTitle icon={Newspaper}>{t("title")}</IconTitle>} intro={t("subtitle")}>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-3">
        {cards.map((card) => (
          <PostCard key={card.id} card={card} locale={locale} labels={labels} />
        ))}
        <SeeAllCard href={BLOG_PATH} label={t("backToBlog")} meta={t("stats", { count: total })} />
      </div>
    </SectionShell>
  );
}
