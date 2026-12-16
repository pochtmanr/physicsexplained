import clsx from "clsx";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/lib/seo/config";
import { ArticleLayout } from "@/components/layout/article-layout";
import { Section } from "@/components/layout/section";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { LegalToc } from "@/components/legal/legal-toc";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock,
  Cookie,
  FileText,
  Mail,
  Scale,
  ShieldCheck,
  type AppIcon,
} from "@/components/ui/icons";

export type LegalDoc = "privacy" | "terms" | "cookies";

export interface LegalSection {
  /** Anchor for the contents list, e.g. "your-rights". */
  id: string;
  title: string;
  content: ReactNode;
}

export interface LegalHighlight {
  icon: AppIcon;
  title: string;
  body: string;
}

const DOCS: { doc: LegalDoc; href: string; footerKey: string; icon: AppIcon }[] = [
  { doc: "privacy", href: "/privacy", footerKey: "privacyPolicy", icon: ShieldCheck },
  { doc: "terms", href: "/terms", footerKey: "termsOfService", icon: FileText },
  { doc: "cookies", href: "/cookies", footerKey: "cookiePolicy", icon: Cookie },
];

/** Classes for a bulleted list inside a legal section. */
export const LEGAL_LIST = "list-disc space-y-2 ps-6 marker:text-[var(--color-fg-3)]";

/** A table inside a legal section: a tray holding a card, scrolling sideways on phones. */
export const LEGAL_TABLE = {
  wrap: clsx(surface.tray, "not-prose my-6 p-1.5 md:p-2"),
  card: clsx(surface.card, "overflow-x-auto"),
  table: "w-full text-sm text-[var(--color-fg-1)]",
  th: "px-4 py-3 text-start align-bottom text-xs font-medium text-[var(--color-fg-3)]",
  td: "px-4 py-3 align-top leading-relaxed",
  row: "border-t border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]",
  group:
    "border-t border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)] bg-[color-mix(in_srgb,var(--color-fg-4)_18%,transparent)]",
  code: "font-code text-[13px] whitespace-nowrap text-[var(--color-cyan)]",
};

function countWords(value: unknown): number {
  if (typeof value === "string") return value.split(/\s+/).filter(Boolean).length;
  if (value && typeof value === "object") {
    return Object.values(value).reduce<number>((n, v) => n + countWords(v), 0);
  }
  return 0;
}

/**
 * A legal page (privacy, terms, cookies) in the article system: a header card
 * with the date and reading time, an "at a glance" summary, numbered sections
 * down the reading column, and in the aside a contents list that follows the
 * reader plus the other two policies. On small screens the contents fold into
 * a disclosure above the sections.
 */
export async function LegalPage({
  doc,
  title,
  intro,
  highlights,
  lead,
  sections,
}: {
  doc: LegalDoc;
  title: string;
  /** One line under the title: what this document is for. */
  intro: string;
  /** Three or four plain-language takeaways shown before the sections. */
  highlights: LegalHighlight[];
  /** Optional block between the summary and the sections (e.g. live cookie settings). */
  lead?: ReactNode;
  sections: LegalSection[];
}) {
  const t = await getTranslations("legal");
  const tFooter = await getTranslations("common.footer");
  const others = DOCS.filter((d) => d.doc !== doc);
  const minutes = Math.max(1, Math.ceil(countWords(t.raw(doc)) / 220));
  const toc = sections.map(({ id, title }) => ({ id, title }));

  return (
    <ArticleLayout
      aside={
        <div className={clsx(surface.tray, "sticky top-[calc(var(--nav-offset)+1rem)] space-y-2 p-2")}>
          <div className={clsx(surface.card, "p-4")}>
            <h2 className="mb-3 text-xs font-medium text-[var(--color-fg-3)]">{t("onThisPage")}</h2>
            <LegalToc items={toc} label={t("onThisPage")} />
          </div>
          <nav aria-label={t("otherPolicies")} className={clsx(surface.card, "p-1.5")}>
            <h2 className="flex items-center gap-1.5 px-2.5 pt-2 pb-1.5 text-xs font-medium text-[var(--color-fg-3)]">
              <Scale aria-hidden="true" size={12} />
              {t("otherPolicies")}
            </h2>
            <ul>
              {others.map((d) => (
                <li key={d.doc}>
                  <Link
                    href={d.href}
                    className="group flex items-center gap-2.5 rounded-[calc(var(--radius-tile)-4px)] px-2.5 py-2 text-sm text-[var(--color-fg-1)] outline-none transition-colors hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] hover:text-[var(--color-fg-0)] focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] motion-reduce:transition-none"
                  >
                    <d.icon aria-hidden="true" size={15} className="shrink-0 text-[var(--color-fg-3)]" />
                    <span className="flex-1">{tFooter(d.footerKey)}</span>
                    <ArrowRight
                      aria-hidden="true"
                      size={13}
                      className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 rtl:-scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      }
    >
      <header
        data-article-slot="header"
        className={clsx(surface.card, "relative mb-6 overflow-hidden px-5 py-8 md:mb-10 md:px-8 md:py-12 xl:px-10")}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_120%_at_100%_0%,color-mix(in_srgb,var(--color-cyan)_8%,transparent)_0%,transparent_60%)] rtl:bg-[radial-gradient(70%_120%_at_0%_0%,color-mix(in_srgb,var(--color-cyan)_8%,transparent)_0%,transparent_60%)]"
        />
        <div className="relative">
          <div className={clsx(SECTION_TAG, "flex items-center gap-2")}>
            <Scale aria-hidden="true" size={14} />
            {t("tag")}
          </div>
          <h1 className="mt-4 text-4xl leading-[1.06] tracking-tight text-[var(--color-fg-0)] md:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--color-fg-1)] md:mt-5 md:text-lg">
            {intro}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 text-xs text-[var(--color-fg-2)]">
            <li className="inline-flex items-center gap-1.5 rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] px-3 py-1">
              <CalendarDays aria-hidden="true" size={13} />
              {t("lastUpdated")}
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] px-3 py-1">
              <Clock aria-hidden="true" size={13} />
              {t("readingTime", { minutes })}
            </li>
          </ul>
        </div>
      </header>

      <section aria-labelledby="legal-glance" className="mb-10 md:mb-14">
        <h2 id="legal-glance" className={clsx(SECTION_TAG, "mb-3")}>
          {t("atAGlance")}
        </h2>
        <ul className={clsx(surface.tray, "grid gap-1.5 p-1.5 sm:grid-cols-2 md:gap-2 md:p-2")}>
          {highlights.map((h) => (
            <li key={h.title} className={clsx(surface.card, "flex gap-3 p-4")}>
              <span className="inline-grid size-9 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-cyan)_12%,transparent)] text-[var(--color-cyan)]">
                <h.icon aria-hidden="true" size={18} />
              </span>
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold leading-snug text-[var(--color-fg-0)]">{h.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--color-fg-2)]">{h.body}</p>
              </div>
            </li>
          ))}
        </ul>
        {lead ? <div className={clsx(surface.card, "mt-2 p-4")}>{lead}</div> : null}
      </section>

      <details className={clsx(surface.card, "group mb-10 lg:hidden")}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-[var(--color-fg-0)] [&::-webkit-details-marker]:hidden">
          {t("onThisPage")}
          <ChevronDown aria-hidden="true" size={14} className="transition-transform group-open:rotate-180" />
        </summary>
        <ol className="space-y-1 px-4 pb-4 text-sm">
          {toc.map((item, i) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="flex gap-2.5 py-1 text-[var(--color-fg-1)] hover:text-[var(--color-fg-0)]">
                <span className="tabular-nums text-[var(--color-fg-3)]">{String(i + 1).padStart(2, "0")}</span>
                {item.title}
              </a>
            </li>
          ))}
        </ol>
      </details>

      {sections.map((s, i) => (
        <Section key={s.id} id={s.id} index={i + 1} title={s.title}>
          {s.content}
        </Section>
      ))}

      <section className={clsx(surface.tray, "p-1.5 md:p-2")}>
        <div className={clsx(surface.card, "flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between md:p-6")}>
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-[var(--color-fg-0)]">{t("questions.title")}</h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--color-fg-2)]">{t("questions.body")}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a
              href={`mailto:${SITE.company.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-fg-4)] px-4 py-2 text-sm text-[var(--color-fg-0)] transition-colors hover:border-[var(--color-cyan-dim)]"
            >
              <Mail aria-hidden="true" size={14} />
              {SITE.company.email}
            </a>
            <Link
              href="/about#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-fg-4)] px-4 py-2 text-sm text-[var(--color-fg-0)] transition-colors hover:border-[var(--color-cyan-dim)]"
            >
              {t("questions.contact")}
              <ArrowRight aria-hidden="true" size={14} className="rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
      </section>

      <nav
        aria-label={t("otherPolicies")}
        className="mt-6 flex flex-wrap items-center gap-2 text-sm text-[var(--color-fg-3)] lg:hidden"
      >
        {others.map((d, i) => (
          <span key={d.doc} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">·</span> : null}
            <Link href={d.href} className="transition-colors hover:text-[var(--color-fg-0)]">
              {tFooter(d.footerKey)}
            </Link>
          </span>
        ))}
      </nav>
    </ArticleLayout>
  );
}
