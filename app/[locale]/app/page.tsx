import clsx from "clsx";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { PAGE_SHELL } from "@/lib/layout";
import { SITE } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildIosAppJsonLd,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/jsonld";
import {
  APP_SHOTS,
  DeviceStage,
  DeviceTrio,
  DuoShot,
  IpadFrame,
  IphoneFrame,
  type AppDevice,
} from "@/components/app/device-mockups";
import { SectionShell } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import faq from "@/components/sections/faq-section.module.css";
import { AppleMark } from "@/components/ui/apple-mark";
import { buttonVariants } from "@/components/ui/button";
import {
  ArrowRight,
  Atom,
  BookOpen,
  BookOpenText,
  Check,
  Gamepad2,
  ListChecks,
  Sparkles,
  type AppIcon,
} from "@/components/ui/icons";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "app.meta" });
  return buildPageMetadata({
    path: "/app",
    locale,
    title: t("title"),
    // The title already ends with the site name.
    absoluteTitle: true,
    description: t("description"),
  });
}

/** What the app holds, each with the matching page of the site. */
const FEATURES: ReadonlyArray<{ key: string; icon: AppIcon; href?: string }> = [
  { key: "topics", icon: BookOpen, href: "/branches" },
  { key: "simulations", icon: Atom },
  { key: "ask", icon: Sparkles, href: "/ask" },
  { key: "train", icon: ListChecks, href: "/train" },
  { key: "playgrounds", icon: Gamepad2, href: "/play" },
  { key: "reference", icon: BookOpenText, href: "/dictionary" },
];

const DEVICES: readonly AppDevice[] = ["iphone", "ipad", "duo"];
const FACTS = ["free", "plan", "ads", "os", "language"] as const;
const QUESTIONS = ["free", "devices", "same", "account", "android"] as const;

/** Each device alone, in a card of the devices section. */
const DEVICE_SIZES = "(min-width: 1024px) 26vw, (min-width: 640px) 50vw, 80vw";

export default async function AppPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("app");

  const alts: Record<AppDevice, string> = {
    iphone: t("alt.iphone"),
    ipad: t("alt.ipad"),
    duo: t("alt.duo"),
  };
  const pageUrl = SITE.localizedUrl("/app", locale);
  const questions = QUESTIONS.map((id) => ({
    id,
    question: t(`faq.items.${id}.q`),
    answer: t(`faq.items.${id}.a`),
  }));

  const download = (
    <a
      href={SITE.iosApp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("hero.ctaAria")}
      className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link justify-center" })}
    >
      <AppleMark className="size-3.5 shrink-0 -mt-0.5" />
      {t("hero.cta")}
    </a>
  );

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd
        data={buildIosAppJsonLd({
          pageUrl,
          description: t("meta.description"),
          inLanguage: locale,
          screenshots: DEVICES.map((d) => SITE.buildUrl(APP_SHOTS[d].src)),
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: SITE.name, url: SITE.localizedUrl("/", locale) },
          { name: t("breadcrumb"), url: pageUrl },
        ])}
      />
      <JsonLd data={buildFaqPageJsonLd(questions, locale)} />

      <section className={`${PAGE_SHELL} pt-2 md:pt-4`}>
        <div className={clsx(surface.shell, "p-2 md:p-4")}>
          <div
            className={clsx(
              surface.card,
              "grid grid-cols-1 gap-2 p-2 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,54%)]",
            )}
          >
            <div className="flex min-w-0 flex-col px-4 py-6 md:p-8">
              <h1 className="max-w-[20ch] text-page tracking-tight text-[var(--color-fg-0)] text-balance">
                {t("hero.titleLead")}{" "}
                <span className="font-display italic text-[var(--color-cyan)]">
                  {t("hero.titleHighlight")}
                </span>
              </h1>
              <p className="mt-3 max-w-[52ch] text-lead text-[var(--color-fg-2)] md:mt-4">
                {t("hero.intro")}
              </p>
              <div className="mt-auto flex flex-col items-start gap-3 pt-8 md:flex-row md:items-center md:pt-10">
                {download}
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">
                  {t("hero.meta")}
                </span>
              </div>
            </div>
            <DeviceStage
              seed="hero"
              className={clsx(surface.well, "min-h-[16rem] px-4 py-8 md:px-8 md:py-12")}
            >
              <DeviceTrio alts={alts} width={{ base: 90, lg: 50 }} priority />
            </DeviceStage>
          </div>
        </div>
      </section>

      <SectionShell title={t("features.title")} intro={t("features.intro")}>
        <ul className="grid gap-2 sm:grid-cols-2 md:gap-3 lg:grid-cols-3">
          {FEATURES.map(({ key, icon: Icon, href }) => {
            const body = (
              <>
                <Icon aria-hidden="true" size={20} className="text-[var(--color-cyan)]" />
                <h3 className="mt-6 text-lg leading-snug font-semibold text-[var(--color-fg-0)]">
                  {t(`features.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-2)] md:text-[15px]">
                  {t(`features.items.${key}.body`)}
                </p>
                {href ? (
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
                    {t(`features.items.${key}.link`)}
                    <ArrowRight
                      aria-hidden="true"
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5 motion-reduce:transition-none"
                    />
                  </span>
                ) : null}
              </>
            );
            const className = clsx(surface.card, "group flex h-full flex-col p-5 md:p-6");
            return (
              <li key={key}>
                {href ? (
                  <Link
                    href={href}
                    className={clsx(
                      className,
                      "outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]",
                    )}
                  >
                    {body}
                  </Link>
                ) : (
                  <div className={className}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </SectionShell>

      <SectionShell title={t("devices.title")} intro={t("devices.intro")}>
        <ul className="grid gap-2 md:gap-3 lg:grid-cols-3">
          {DEVICES.map((device) => (
            <li key={device} className={clsx(surface.card, "flex flex-col p-2")}>
              <DeviceStage
                seed={device}
                className={clsx(surface.well, "h-[22rem] px-6 py-8 md:h-[26rem]")}
              >
                {device === "iphone" ? (
                  <IphoneFrame alt={alts.iphone} sizes={DEVICE_SIZES} className="!h-full !w-auto" />
                ) : device === "ipad" ? (
                  <IpadFrame alt={alts.ipad} sizes={DEVICE_SIZES} className="max-w-[30rem]" />
                ) : (
                  <DuoShot alt={alts.duo} sizes={DEVICE_SIZES} className="max-w-[32rem]" />
                )}
              </DeviceStage>
              <div className="px-4 py-5 md:px-5 md:py-6">
                <h3 className="text-lg leading-snug font-semibold text-[var(--color-fg-0)]">
                  {t(`devices.items.${device}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-2)] md:text-[15px]">
                  {t(`devices.items.${device}.body`)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title={t("details.title")}>
        <div
          className={clsx(
            surface.card,
            "grid gap-6 p-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-10 md:p-8",
          )}
        >
          <div className="flex flex-col">
            <div className="space-y-4 text-base leading-relaxed text-[var(--color-fg-1)] md:text-lg">
              <p>{t("details.p1")}</p>
              <p>{t("details.p2")}</p>
            </div>
            <div className="mt-auto flex pt-8">{download}</div>
          </div>
          <ul className="grid content-start gap-2.5">
            {FACTS.map((key) => (
              <li
                key={key}
                className="flex items-start gap-2.5 text-sm text-[var(--color-fg-1)] md:text-[15px]"
              >
                <span className="mt-0.5 inline-grid size-5 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--color-cyan)_14%,transparent)] text-[var(--color-cyan)]">
                  <Check aria-hidden="true" size={12} />
                </span>
                {t(`details.facts.${key}`)}
              </li>
            ))}
          </ul>
        </div>
      </SectionShell>

      <SectionShell id="faq" layout="split-start" titleBeside title={t("faq.title")}>
        <div className="grid gap-2 md:gap-3">
          {questions.map((q) => (
            <details key={q.id} className={`${surface.card} ${faq.item}`}>
              <summary className={faq.summary}>
                <h3 className={faq.question}>{q.question}</h3>
                <span aria-hidden="true" className={faq.icon} />
              </summary>
              <div className={faq.answer}>
                <p>{q.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </SectionShell>
    </main>
  );
}
