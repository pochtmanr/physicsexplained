import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { locales } from "@/i18n/config";
import { Nav } from "@/components/layout/nav";
import { NavGate } from "@/components/layout/nav-gate";
import { Footer } from "@/components/layout/footer";
import { FooterGate } from "@/components/layout/footer-gate";
import { HtmlDirSync } from "@/components/layout/html-dir-sync";
import { RouteScrollManager } from "@/components/layout/route-scroll-manager";
import { RouteProgress } from "@/components/layout/route-progress";
import { HtmlShell } from "@/app/html-shell";
import { CookieConsent } from "@/components/cookie-consent";
import { OutsideEmbed } from "@/components/embed/outside-embed";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as any)) notFound();
  setRequestLocale(locale);
  const all = await getMessages();
  // Only what client components across the site use. `play` (about 100 KB) is
  // added by the layouts of /play and /sandbox, and fetched in the browser by
  // a playground shown elsewhere (components/i18n/play-text.tsx). Of `scenes` (over 1 MB)
  // the page carries just the two groups that render on the server; figures
  // fetch the rest in the browser (components/i18n/scene-text.tsx). `about`
  // and `legal` are read on the server only.
  const scenes = all.scenes as Record<string, unknown>;
  const messages = {
    common: all.common,
    home: all.home,
    dashboard: all.dashboard,
    scenes: { card: scenes.card, guide: scenes.guide },
  };

  return (
    <HtmlShell locale={locale}>
    <NextIntlClientProvider messages={messages}>
      <HtmlDirSync />
      <RouteScrollManager />
      <RouteProgress />
      <NavGate>
        <Nav />
      </NavGate>
      <div className="flex-1">{children}</div>
      <FooterGate>
        <Footer />
      </FooterGate>
      {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ? (
        // Not on the frame-only pages: no banner and no analytics inside a chat.
        <OutsideEmbed>
          <CookieConsent gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        </OutsideEmbed>
      ) : null}
    </NextIntlClientProvider>
    </HtmlShell>
  );
}
