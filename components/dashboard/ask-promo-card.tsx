import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SECTION_TAG } from "@/components/sections/section-shell";
import { Link } from "@/i18n/navigation";
import { AskTyping } from "./ask-typing";
import styles from "./ask-promo-card.module.css";

/** The way into Ask from the dashboard: a picture and a question being typed. */
export async function AskPromoCard({ className }: { className?: string }) {
  const t = await getTranslations("dashboard.home.askCard");
  return (
    // The picture is dark: the card keeps the dark theme's colours in both themes.
    <Link href="/ask" data-theme="dark" className={clsx("nav-link", styles.card, className)}>
      <span aria-hidden="true" className={styles.art}>
        <Image
          src="/images/profile/ask-bloom.webp"
          alt=""
          fill
          sizes="(min-width: 768px) 55vw, 100vw"
          className={styles.picture}
        />
      </span>
      <span className={SECTION_TAG}>{t("tag")}</span>
      <span className={styles.copy}>
        <span className="block text-2xl leading-tight tracking-tight text-[var(--color-fg-0)] md:text-3xl">
          {t("title")}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-[var(--color-fg-1)]">{t("text")}</span>
      </span>
      <span className={styles.bar}>
        <AskTyping questions={t.raw("questions") as string[]} />
        <span className={styles.cta}>
          {t("cta")}
          <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" className="rtl:-scale-x-100" />
        </span>
      </span>
    </Link>
  );
}
