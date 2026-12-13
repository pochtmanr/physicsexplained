"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { StatusPage } from "@/components/layout/status-page";

/** Error boundary for pages under [locale]; the layout (nav, footer) stays. */
export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("common.pages.error");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      code="500"
      eyebrow={t("eyebrow")}
      title={t("title")}
      intro={t("intro")}
      actions={
        <>
          <Button variant="primary" size="hero" onClick={reset}>
            {t("retry")}
          </Button>
          <Link href="/" className={buttonVariants({ variant: "ghost", size: "hero", className: "nav-link" })}>
            {t("home")}
          </Link>
        </>
      }
      footnote={error.digest ? t("digest", { digest: error.digest }) : undefined}
    />
  );
}
