import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/jsonld";
import { buildFaqPageJsonLd } from "@/lib/seo/jsonld";
import { SITE } from "@/lib/seo/config";
import { GITHUB_HREF } from "./philosophy-cards";
import { IconTitle, SectionShell } from "./section-shell";
import { MessageCircleQuestion, ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import surface from "./surface.module.css";
import styles from "./faq-section.module.css";

/** Question ids in display order, with where each answer's link goes. */
const QUESTIONS: ReadonlyArray<{ id: string; href?: string; external?: boolean }> = [
  { id: "free" },
  { id: "topics", href: "/branches" },
  { id: "accuracy" },
  { id: "practice", href: "/train" },
  { id: "ask", href: "/ask" },
  { id: "app", href: SITE.iosApp.url, external: true },
  { id: "open", href: GITHUB_HREF, external: true },
];

interface Item {
  q: string;
  a: string;
  link?: string;
}

/** Common questions in native disclosure elements (no script), with FAQPage data. */
export async function FaqSection() {
  const t = await getTranslations("home.faq");
  const locale = await getLocale();
  const items = t.raw("items") as Record<string, Item | undefined>;
  const rows = QUESTIONS.flatMap((q) => {
    const item = items[q.id];
    return item ? [{ ...q, ...item }] : [];
  });

  return (
    <SectionShell id="faq" layout="split-start" titleBeside title={<IconTitle icon={MessageCircleQuestion}>{t("title")}</IconTitle>}>
      <JsonLd
        data={buildFaqPageJsonLd(
          rows.map((r) => ({ question: r.q, answer: r.a })),
          locale,
        )}
      />
      <div className="grid gap-2 md:gap-3">
        {rows.map((r) => (
          <details key={r.id} className={`${surface.card} ${styles.item}`}>
            <summary className={styles.summary}>
              <h3 className={styles.question}>{r.q}</h3>
              <span aria-hidden="true" className={styles.icon} />
            </summary>
            <div className={styles.answer}>
              <p>{r.a}</p>
              {r.href && r.link ? (
                r.external ? (
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                    {r.link} <ArrowUpRight size="1em" aria-hidden="true" className="inline-block align-[-0.125em] rtl:-scale-x-100" />
                  </a>
                ) : (
                  <Link href={r.href} className={styles.link}>
                    {r.link} <span aria-hidden="true" className={styles.arrow}><ArrowRight size="1em" className="inline-block align-[-0.125em]" /></span>
                  </Link>
                )
              ) : null}
            </div>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}
