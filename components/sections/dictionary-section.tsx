import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { getContentEntriesByKind } from "@/lib/content/fetch";
import { IconTitle, SectionShell } from "./section-shell";
import { BookOpenText } from "@/components/ui/icons";
import { SeeAllCard } from "./see-all-card";
import surface from "./surface.module.css";

export async function DictionarySection() {
  const t = await getTranslations("home.dictionary");
  const tDict = await getTranslations("common.pages.dictionary");
  const locale = await getLocale();
  const entries = await getContentEntriesByKind("glossary", locale);
  const preview = entries.slice(0, 8);

  return (
    <SectionShell
      id="dictionary"
      layout="split-start"
      title={<IconTitle icon={BookOpenText}>{t("title")}</IconTitle>}
      intro={t("subtitle")}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:gap-3 lg:grid-cols-2 xl:grid-cols-4">
        {preview.map((entry) => {
          const displayTerm = entry.title;
          const displayShort = entry.subtitle ?? "";
          const category =
            typeof entry.meta.category === "string" ? entry.meta.category : "concept";
          return (
            <Link
              key={entry.slug}
              href={`/dictionary/${entry.slug}`}
              className={`${surface.card} group relative flex h-full min-h-[120px] flex-col p-4 md:min-h-[140px]`}
            >
              <div className="flex items-start justify-between">
                <span className="ui-eyebrow text-[11px] text-[var(--color-cyan-dim)]">
                  {tDict(`categorySingular.${category}`)}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-4 items-center justify-center text-xs leading-none text-[var(--color-fg-3)] transition-all duration-[240ms] ease-out group-hover:-rotate-45 group-hover:text-[var(--color-cyan)] rtl:-scale-x-100 rtl:group-hover:rotate-45"
                >
                  →
                </span>
              </div>
              <div className="mt-2 ui-label text-[12px] text-[var(--color-fg-0)] transition-colors group-hover:text-[var(--color-cyan)] md:text-xs">
                {displayTerm}
              </div>
              <p className="mt-1.5 text-xs leading-snug text-[var(--color-fg-3)] line-clamp-2">
                {displayShort}
              </p>
            </Link>
          );
        })}
        {entries.length > preview.length ? (
          <SeeAllCard
            href="/dictionary"
            label={t("seeAll")}
            meta={t("seeAllMeta", { count: entries.length })}
          />
        ) : null}
      </div>
    </SectionShell>
  );
}
