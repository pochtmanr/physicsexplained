import clsx from "clsx";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { buildBreadcrumbJsonLd, buildFaqPageJsonLd } from "@/lib/seo/jsonld";
import { SUPPORT_CATEGORIES, type SupportCategory } from "@/lib/support/validate";
import { JsonLd } from "@/components/seo/jsonld";
import { PageHero } from "@/components/layout/page-hero";
import { SectionShell } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import faq from "@/components/sections/faq-section.module.css";
import { SupportForm, type SupportFormLabels } from "@/components/support-desk/support-form";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight, MessageCircleQuestion } from "@/components/ui/icons";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "support.meta" });
  return buildPageMetadata({
    path: "/support",
    locale,
    title: t("title"),
    description: t("description"),
  });
}

/**
 * The questions, in the order shown. Each answer was checked against the
 * Terms, the Privacy Policy and the billing pages; change one only together
 * with the page it rests on (docs/support.md lists which).
 */
const QUESTIONS = [
  "plans",
  "cancel",
  "refunds",
  "restore",
  "charged",
  "signIn",
  "deleteAccount",
  "askLimits",
  "contentError",
  "requestTopic",
  "languages",
  "connector",
] as const;

const LABEL = "text-xs font-medium text-[var(--color-fg-3)]";
const RESULTS = ["sent", "invalid", "captcha", "rateLimited", "error"] as const;

export default async function SupportPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("support");
  const pageUrl = SITE.localizedUrl("/support", locale);

  const questions = QUESTIONS.map((id) => ({
    id,
    question: t(`faq.items.${id}.q`),
    answer: t(`faq.items.${id}.a`),
  }));

  // The `support` messages stay on the server; the form gets its words as props.
  const labels: SupportFormLabels = {
    category: t("form.category"),
    categories: Object.fromEntries(
      SUPPORT_CATEGORIES.map((key) => [key, t(`form.categories.${key}`)]),
    ) as Record<SupportCategory, string>,
    email: t("form.email"),
    emailHint: t("form.emailHint"),
    name: t("form.name"),
    namePlaceholder: t("form.namePlaceholder"),
    message: t("form.message"),
    messagePlaceholder: t("form.messagePlaceholder"),
    send: t("form.send"),
    sending: t("form.sending"),
    result: Object.fromEntries(
      // `sent` keeps its {number} placeholder: the form puts the ticket number there.
      RESULTS.map((key) => [key, key === "sent" ? t.raw("form.result.sent") : t(`form.result.${key}`)]),
    ) as SupportFormLabels["result"],
  };

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd data={buildFaqPageJsonLd(questions, locale)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: SITE.name, url: SITE.localizedUrl("/", locale) },
          { name: t("breadcrumb"), url: pageUrl },
        ])}
      />
      <PageHero
        icon={MessageCircleQuestion}
        title={t("hero.title")}
        intro={t("hero.intro")}
        actions={
          <a href="#contact" className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link" })}>
            {t("hero.toForm")}
          </a>
        }
      />

      <SectionShell id="faq" layout="split-start" titleBeside title={t("faq.title")} intro={t("faq.intro")}>
        <div className="grid gap-2 md:gap-3">
          {questions.map((q) => (
            <details key={q.id} id={`faq-${q.id}`} className={`${surface.card} ${faq.item}`}>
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

      <SectionShell
        id="contact"
        title={t("contact.title")}
        layout="split-start"
        intro={t("contact.intro")}
        actions={
          <div className="grid w-full gap-2 sm:grid-cols-2 lg:grid-cols-1">
            <div className={clsx(surface.card, "p-4")}>
              <div className={LABEL}>{t("contact.replyLabel")}</div>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-fg-1)]">{t("contact.reply")}</p>
            </div>
            <div className={clsx(surface.card, "p-4")}>
              <div className={LABEL}>{t("contact.privacyLabel")}</div>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-fg-1)]">{t("contact.privacy")}</p>
              <Link
                href="/privacy"
                className="mt-2 inline-flex items-center gap-1.5 text-sm text-[var(--color-fg-0)] transition-colors hover:text-[var(--color-cyan)]"
              >
                {t("contact.privacyLink")}
                <ArrowRight aria-hidden="true" size={13} className="rtl:-scale-x-100" />
              </Link>
            </div>
          </div>
        }
      >
        <div className={clsx(surface.card, "px-4 py-5 md:px-6 md:py-6")}>
          <SupportForm labels={labels} locale={locale} />
        </div>
      </SectionShell>
    </main>
  );
}
