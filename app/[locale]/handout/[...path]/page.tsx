import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HandoutBlocks, HandoutInline } from "@/components/present/handout-blocks";
import { PrintButton } from "@/components/present/print-button";
import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import { setFormulasApart } from "@/lib/content/display-equations";
import { loadExportable } from "@/lib/present/load";
import { isLocale } from "@/lib/present/locale";
import { SITE } from "@/lib/seo/config";
import styles from "@/components/present/handout.module.css";

// Built on first request and kept for a day, like the Markdown mirrors.
export const revalidate = 86400;

type Params = Promise<{ locale: string; path: string[] }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, path } = await params;
  if (!isLocale(locale)) notFound();
  const doc = await loadExportable(path, locale);
  // Here as well as in the page: thrown before any HTML is sent, it is a real 404.
  if (!doc) notFound();
  return {
    // Also the name the browser offers for the saved PDF.
    title: doc.title,
    robots: { index: false, follow: true },
    alternates: { canonical: SITE.localizedUrl(doc.pagePath, locale) },
  };
}

/** An article or a dictionary term as a printable sheet. */
export default async function HandoutPage({ params }: { params: Params }) {
  const { locale, path } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const doc = await loadExportable(path, locale);
  if (!doc) notFound();
  const [t, tCallout] = await Promise.all([
    getTranslations("common.export.handoutPage"),
    getTranslations("common.callout"),
  ]);
  const url = SITE.localizedUrl(doc.pagePath, locale);
  const shownUrl = url.replace(/^https?:\/\//, "");

  return (
    <main className={styles.screen}>
      <div className={styles.toolbar}>
        <Link href={doc.pagePath} className={buttonVariants({ variant: "ghost", size: "sm" })}>
          <ArrowLeft aria-hidden="true" size={14} className="shrink-0 rtl:-scale-x-100" />
          <span>{t("back")}</span>
        </Link>
        <PrintButton>{t("print")}</PrintButton>
      </div>

      <article className={styles.page}>
        <div className={styles.masthead}>
          <span>{SITE.name}</span>
          <bdi dir="ltr">{shownUrl}</bdi>
        </div>
        <h1>{doc.title}</h1>
        {doc.subtitle ? <p className={styles.subtitle}>{doc.subtitle}</p> : null}
        {doc.localeFallback ? <p className={styles.subtitle}>{t("translationPending")}</p> : null}

        <HandoutBlocks
          blocks={setFormulasApart(doc.blocks)}
          url={url}
          labels={{
            callout: (variant) => (tCallout.has(variant) ? tCallout(variant) : tCallout("note")),
            interactive: (address) => t("interactive", { url: address }),
          }}
        />

        {doc.questions.length > 0 ? (
          <section className={styles.section}>
            <h2>{t("questions")}</h2>
            {doc.questions.map((q) => (
              <div key={q.question} className={styles.question}>
                <h3>{q.question}</h3>
                <p><HandoutInline inlines={q.answer} /></p>
              </div>
            ))}
          </section>
        ) : null}

        <p className={styles.source}>{t("source", { url: shownUrl })}</p>
      </article>
    </main>
  );
}
