import { Link } from "@/i18n/navigation";
import { User } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getContentEntriesByKind } from "@/lib/content/fetch";
import { buttonVariants } from "@/components/ui/button";
import { SectionShell } from "./section-shell";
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
      tag={t("tag")}
      title={t("title")}
      titleClassName="uppercase"
      intro={t("subtitle")}
      actions={
        physicists.length > 8 ? (
          <Link
            href="/physicists"
            className={buttonVariants({ variant: "ghost", size: "cta-row", className: "nav-link" })}
          >
            <User aria-hidden="true" size={14} strokeWidth={1.6} />
            {t("viewAll", { count: physicists.length })}
          </Link>
        ) : null
      }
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
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-cyan-dim)]">
                  {born}&ndash;{died}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-4 items-center justify-center text-xs leading-none text-[var(--color-fg-3)] transition-all duration-[240ms] ease-out group-hover:-rotate-45 group-hover:text-[var(--color-cyan)] rtl:-scale-x-100 rtl:group-hover:rotate-45"
                >
                  →
                </span>
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-0)] transition-colors group-hover:text-[var(--color-cyan)] md:text-xs">
                {shortName}
              </div>
              <p className="mt-1.5 text-xs leading-snug text-[var(--color-fg-3)] line-clamp-2">
                {oneLiner}
              </p>
            </Link>
          );
        })}
      </div>
    </SectionShell>
  );
}
