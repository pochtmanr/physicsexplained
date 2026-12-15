import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { getContentEntriesByKind } from "@/lib/content/fetch";
import { IconTitle, SectionShell } from "./section-shell";
import { UserRound } from "@/components/ui/icons";
import { SeeAllCard } from "./see-all-card";
import surface from "./surface.module.css";

export async function PhysicistsSection() {
  const t = await getTranslations("home.physicists");
  const locale = await getLocale();
  const physicists = await getContentEntriesByKind("physicist", locale);
  const preview = physicists.slice(0, 8);

  return (
    <SectionShell
      id="physicists"
      layout="split-end"
      title={<IconTitle icon={UserRound}>{t("title")}</IconTitle>}
      intro={t("subtitle")}
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:gap-3 lg:grid-cols-2 xl:grid-cols-4">
        {preview.map((p) => {
          const born = typeof p.meta.born === "string" ? p.meta.born : "";
          const died = typeof p.meta.died === "string" ? p.meta.died : "";
          const shortName =
            typeof p.meta.shortName === "string" ? p.meta.shortName : p.title;
          const oneLiner = p.subtitle ?? "";
          return (
            <Link
              key={p.slug}
              href={`/physicists/${p.slug}`}
              className={`${surface.card} group relative flex h-full min-h-[120px] flex-col p-4 md:min-h-[140px]`}
            >
              <div className="flex items-start justify-between">
                <span className="ui-eyebrow text-[11px] text-[var(--color-cyan-dim)]">
                  {born}&ndash;{died}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-4 items-center justify-center text-xs leading-none text-[var(--color-fg-3)] transition-all duration-[240ms] ease-out group-hover:-rotate-45 group-hover:text-[var(--color-cyan)] rtl:-scale-x-100 rtl:group-hover:rotate-45"
                >
                  →
                </span>
              </div>
              <div className="mt-2 ui-label text-[12px] text-[var(--color-fg-0)] transition-colors group-hover:text-[var(--color-cyan)] md:text-xs">
                {shortName}
              </div>
              <p className="mt-1.5 text-xs leading-snug text-[var(--color-fg-3)] line-clamp-2">
                {oneLiner}
              </p>
            </Link>
          );
        })}
        {physicists.length > preview.length ? (
          <SeeAllCard
            href="/physicists"
            label={t("seeAll")}
            meta={t("seeAllMeta", { count: physicists.length })}
          />
        ) : null}
      </div>
    </SectionShell>
  );
}
