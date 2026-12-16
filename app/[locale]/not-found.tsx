import { ArrowRight } from "@/components/ui/icons";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { StatusPage } from "@/components/layout/status-page";

/**
 * The 404 inside the locale layout (nav, footer, translated strings). Shown
 * when a page under [locale] calls notFound(); unmatched URLs outside any
 * locale route fall back to app/not-found.tsx.
 */
export default function LocaleNotFound() {
  const t = useTranslations("common.pages.notFound");
  return (
    <StatusPage
      code="404"
      eyebrow={t("eyebrow")}
      title={t("title")}
      intro={t("intro")}
      actions={
        <>
          <Link href="/" className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link" })}>
            {t("home")}
          </Link>
          <Link href="/branches" className={buttonVariants({ variant: "ghost", size: "hero", className: "nav-link" })}>
            <span>{t("branches")}</span>
            <ArrowRight size={18} aria-hidden="true" className="rtl:-scale-x-100" />
          </Link>
        </>
      }
    />
  );
}
