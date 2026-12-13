import clsx from "clsx";
import type { ReactNode } from "react";
import { Scale } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArticleLayout } from "@/components/layout/article-layout";
import { TopicHeader } from "@/components/layout/topic-header";
import { Section } from "@/components/layout/section";
import surface from "@/components/sections/surface.module.css";

export type LegalDoc = "privacy" | "terms" | "cookies";

export interface LegalSection {
  title: string;
  content: ReactNode;
}

const DOCS: { doc: LegalDoc; href: string; footerKey: string }[] = [
  { doc: "privacy", href: "/privacy", footerKey: "privacyPolicy" },
  { doc: "terms", href: "/terms", footerKey: "termsOfService" },
  { doc: "cookies", href: "/cookies", footerKey: "cookiePolicy" },
];

/** Classes for a bulleted list inside a legal section. */
export const LEGAL_LIST = "list-disc space-y-2 ps-6";

/**
 * A legal page (privacy, terms, cookies) in the article system: the header
 * card with the "last updated" line, numbered sections down the reading
 * column, and the other two policies in the aside (and under the article on
 * small screens, where the aside is hidden).
 */
export async function LegalPage({
  doc,
  title,
  sections,
}: {
  doc: LegalDoc;
  title: string;
  sections: LegalSection[];
}) {
  const t = await getTranslations("legal");
  const tFooter = await getTranslations("common.footer");
  const others = DOCS.filter((d) => d.doc !== doc);

  return (
    <ArticleLayout
      aside={
        <nav
          aria-label={t("tag")}
          className={clsx(surface.tray, "sticky top-[calc(var(--nav-offset)+1rem)] p-2")}
        >
          <div className={clsx(surface.card, "p-1.5")}>
            <h2 className="flex items-center gap-1.5 px-2.5 pt-2 pb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-3)]">
              <Scale aria-hidden="true" size={12} strokeWidth={1.5} />
              {t("tag")}
            </h2>
            <ul>
              {others.map((d) => (
                <li key={d.doc}>
                  <Link
                    href={d.href}
                    className="group flex items-center justify-between gap-3 rounded-[calc(var(--radius-tile)-4px)] px-2.5 py-2 text-sm text-[var(--color-fg-1)] outline-none transition-colors hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] hover:text-[var(--color-cyan)] focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] motion-reduce:transition-none"
                  >
                    {tFooter(d.footerKey)}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xs opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 rtl:-scale-x-100"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      }
    >
      <TopicHeader eyebrow={<>§ {t("tag")}</>} title={title} subtitle={t("lastUpdated")} />

      {sections.map((s, i) => (
        <Section key={s.title} index={i + 1} title={s.title}>
          {s.content}
        </Section>
      ))}

      <div className="flex flex-wrap items-center gap-2 border-t border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)] pt-6 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)] lg:hidden">
        {others.map((d, i) => (
          <span key={d.doc} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">·</span> : null}
            <Link href={d.href} className="transition-colors hover:text-[var(--color-cyan)]">
              {tFooter(d.footerKey)}
            </Link>
          </span>
        ))}
      </div>
    </ArticleLayout>
  );
}
