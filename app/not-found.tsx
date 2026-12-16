import { ArrowRight } from "@/components/ui/icons";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { HtmlShell } from "@/app/html-shell";
import { StatusPage } from "@/components/layout/status-page";
import { defaultLocale } from "@/i18n/config";
import { DemandBeacon } from "@/components/demand/demand-beacon";

/**
 * The fallback 404 for URLs no locale route matches. It renders outside the
 * locale layout (no nav, no next-intl provider), so its copy is the English
 * text of `common.pages.notFound`.
 */
export default function NotFound() {
  return (
    <HtmlShell locale={defaultLocale}>
      <DemandBeacon kind="404" />
      <StatusPage
        code="404"
        eyebrow="Error · 404"
        title="A pendulum without a pivot."
        intro="This page is missing its fixed point. Nothing to swing around. It may have moved, or the link may be mistyped."
        actions={
          <>
            <Link href="/" className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link" })}>
              Return to origin
            </Link>
            <Link href="/branches" className={buttonVariants({ variant: "ghost", size: "hero", className: "nav-link" })}>
              <span>Browse the branches</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </>
        }
      />
    </HtmlShell>
  );
}
