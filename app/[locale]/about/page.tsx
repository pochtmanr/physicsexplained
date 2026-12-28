import clsx from "clsx";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { buildAboutPageJsonLd } from "@/lib/seo/jsonld";
import { BRANCHES } from "@/lib/content/branches";
import { getTrainGroups } from "@/lib/train/catalogue";
import { PLAYGROUND_SLUGS } from "@/app/[locale]/play/_components/playground-meta";
import { JsonLd } from "@/components/seo/jsonld";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/layout/page-hero";
import { SectionShell } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { buttonVariants } from "@/components/ui/button";
import {
  ArrowUpRight,
  Atom,
  BookOpen,
  Check,
  CheckCircle2,
  Gamepad2,
  Info,
  ListChecks,
  Mail,
  Sigma,
  Sparkles,
  type AppIcon,
} from "@/components/ui/icons";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about.meta" });
  return buildPageMetadata({
    path: "/about",
    locale,
    title: t("title"),
    description: t("description"),
  });
}

const LABEL = "text-xs font-medium text-[var(--color-fg-3)]";
const CONTACT_LINK =
  "mt-1.5 inline-flex items-center gap-2 text-sm text-[var(--color-fg-0)] transition-colors hover:text-[var(--color-cyan)]";

const PRINCIPLES: { key: string; icon: AppIcon; motif: string }[] = [
  { key: "simulations", icon: Atom, motif: "θ″ = −(g/L) sin θ" },
  { key: "equations", icon: Sigma, motif: "F = ma" },
  { key: "checked", icon: CheckCircle2, motif: "✓ ✓ ✓" },
];

const FACTS = ["free", "ads", "analytics", "paid"] as const;
/** The blog's editorial rules, in the order shown. */
const EDITORIAL = ["authors", "sources", "corrections"] as const;

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  const topics = BRANCHES.filter((b) => b.status === "live").reduce((n, b) => n + b.topics.length, 0);
  const problems = getTrainGroups().reduce((n, g) => n + g.problems.length, 0);
  const playgrounds = PLAYGROUND_SLUGS.length;

  const offer: { key: string; icon: AppIcon; count?: number; href: string; external?: boolean }[] = [
    { key: "topics", icon: BookOpen, count: topics, href: "/branches" },
    { key: "problems", icon: ListChecks, count: problems, href: "/train" },
    { key: "playgrounds", icon: Gamepad2, count: playgrounds, href: "/play" },
    { key: "app", icon: Sparkles, href: "/app" },
  ];

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd data={buildAboutPageJsonLd(SITE.localizedUrl("/about", locale))} />
      <PageHero icon={Info} title={t("hero.title")} intro={t("hero.intro")} />

      <SectionShell title={t("principles.title")} intro={t("principles.intro")}>
        <ul className="grid gap-2 md:grid-cols-3 md:gap-3">
          {PRINCIPLES.map(({ key, icon: Icon, motif }) => (
            <li key={key} className={clsx(surface.card, "relative flex flex-col overflow-hidden p-5 md:p-6")}>
              <span
                aria-hidden="true"
                dir="ltr"
                className="pointer-events-none absolute -end-2 top-4 font-code text-sm whitespace-nowrap text-[color-mix(in_srgb,var(--color-cyan)_35%,transparent)]"
              >
                {motif}
              </span>
              <span className="inline-grid size-10 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-cyan)_12%,transparent)] text-[var(--color-cyan)]">
                <Icon aria-hidden="true" size={20} />
              </span>
              <h3 className="mt-8 text-lg leading-snug font-semibold text-[var(--color-fg-0)] md:mt-10">
                {t(`principles.items.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-2)] md:text-[15px]">
                {t(`principles.items.${key}.body`)}
              </p>
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title={t("offer.title")}>
        <ul className="grid gap-2 sm:grid-cols-2 md:gap-3 lg:grid-cols-4">
          {offer.map(({ key, icon: Icon, count, href, external }) => {
            const body = (
              <>
                <div className="flex items-center justify-between">
                  <Icon aria-hidden="true" size={20} className="text-[var(--color-cyan)]" />
                  <ArrowUpRight
                    aria-hidden="true"
                    size={16}
                    className="text-[var(--color-fg-3)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 motion-reduce:transition-none"
                  />
                </div>
                <div className="mt-6">
                  {count !== undefined ? (
                    <div className="text-3xl font-semibold tracking-tight text-[var(--color-fg-0)] tabular-nums">
                      {count.toLocaleString(locale)}
                    </div>
                  ) : null}
                  <div className={clsx("text-base font-medium text-[var(--color-fg-0)]", count !== undefined && "mt-1")}>
                    {t(`offer.${key}.label`)}
                  </div>
                  <p className="mt-1 text-sm leading-snug text-[var(--color-fg-2)]">
                    {t(`offer.${key}.meta`, { count: count ?? 0 })}
                  </p>
                </div>
              </>
            );
            const className = clsx(surface.card, "group flex h-full flex-col p-5 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]");
            return (
              <li key={key}>
                {external ? (
                  <a href={href} target="_blank" rel="noopener" className={className}>
                    {body}
                  </a>
                ) : (
                  <Link href={href} className={className}>
                    {body}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </SectionShell>

      <SectionShell title={t("studio.title")}>
        <div className={clsx(surface.card, "grid gap-6 p-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-10 md:p-8")}>
          <div className="space-y-4 text-base leading-relaxed text-[var(--color-fg-1)] md:text-lg">
            <p>
              {t.rich("studio.p1", {
                company: () => (
                  <a
                    href={`${SITE.company.url}/`}
                    target="_blank"
                    rel="noopener"
                    className="text-[var(--color-fg-0)] underline decoration-[color-mix(in_srgb,var(--color-fg-0)_35%,transparent)] underline-offset-4 hover:decoration-current"
                  >
                    {SITE.company.name}
                  </a>
                ),
              })}
            </p>
            <p>{t("studio.p2")}</p>
          </div>
          <ul className="grid content-start gap-2.5">
            {FACTS.map((key) => (
              <li key={key} className="flex items-start gap-2.5 text-sm text-[var(--color-fg-1)] md:text-[15px]">
                <span className="mt-0.5 inline-grid size-5 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-cyan)_14%,transparent)] text-[var(--color-cyan)]">
                  <Check aria-hidden="true" size={12} />
                </span>
                {t(`studio.facts.${key}`)}
              </li>
            ))}
          </ul>
        </div>
      </SectionShell>

      <SectionShell
        id="editorial"
        title={t("editorial.title")}
        intro={t("editorial.intro")}
        actions={
          <Link href="/blog" className={buttonVariants({ variant: "ghost", size: "sm", className: "nav-link" })}>
            {t("editorial.readBlog")}
          </Link>
        }
      >
        <ul className="grid gap-2 md:grid-cols-3 md:gap-3">
          {EDITORIAL.map((key) => (
            <li key={key} className={clsx(surface.card, "p-5 md:p-6")}>
              <h3 className="text-lg leading-snug font-semibold text-[var(--color-fg-0)]">
                {t(`editorial.items.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-2)] md:text-[15px]">
                {t(`editorial.items.${key}.body`)}
              </p>
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell
        id="contact"
        title={t("contact.title")}
        layout="split-start"
        intro={t("contact.intro")}
        actions={
          <div className="grid w-full gap-2 sm:grid-cols-2 lg:grid-cols-1">
            <div className={clsx(surface.card, "p-4")}>
              <div className={LABEL}>{t("contact.directLabel")}</div>
              <a href={`mailto:${SITE.company.email}`} className={CONTACT_LINK}>
                <Mail aria-hidden="true" size={14} />
                {SITE.company.email}
              </a>
              <p className="mt-2 text-xs text-[var(--color-fg-3)]">{t("contact.reply")}</p>
              <p className="mt-2 text-xs text-[var(--color-fg-3)]">
                {t.rich("contact.support", {
                  link: (chunks) => (
                    <Link href="/support" className="text-[var(--color-fg-1)] underline underline-offset-4 hover:text-[var(--color-cyan)]">
                      {chunks}
                    </Link>
                  ),
                })}
              </p>
            </div>
            <div className={clsx(surface.card, "p-4")}>
              <div className={LABEL}>{t("contact.elsewhereLabel")}</div>
              <a href="https://x.com/simnetiq" target="_blank" rel="noopener" className={CONTACT_LINK}>
                {t("contact.x")}
                <ArrowUpRight aria-hidden="true" size={13} className="rtl:-scale-x-100" />
              </a>
            </div>
          </div>
        }
      >
        <div className={clsx(surface.card, "px-4 py-5 md:px-6 md:py-6")}>
          <ContactForm />
        </div>
      </SectionShell>
    </main>
  );
}
