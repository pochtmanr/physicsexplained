import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { HeroBackground } from "@/components/sections/hero-background";
import { WelcomeFlow } from "@/components/welcome/welcome-flow";
import { firstNameOf, getCurrentUser } from "@/lib/auth/current-user";
import { safeNextPath } from "@/lib/auth/safe-next";
import { BRANCH_SLUGS } from "@/lib/profile/survey-branches";
import { loadSurvey } from "@/lib/profile/survey-store";
import { SITE } from "@/lib/seo/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "dashboard.welcome" });
  return { title: t("metaTitle"), robots: { index: false, follow: false } };
}

/**
 * The welcome flow, shown once after the first sign-in. The auth callback and
 * the signed-in layout send a reader here while their profile row has no
 * welcomed_at (lib/profile/survey-store.ts); the flow sets it on the way out.
 */
export default async function WelcomePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string }>;
}) {
  const { locale } = await params;
  const { next: raw } = await searchParams;
  const dashboard = `/${locale}/dashboard`;
  // `next` comes from the query string: keep it on this site, and never loop back here.
  const safe = raw ? safeNextPath(raw, SITE.baseUrl) : dashboard;
  const next = safe === "/" || /^\/(?:[a-z]{2}\/)?welcome(?:[/?#]|$)/.test(safe) ? dashboard : safe;

  const user = await getCurrentUser();
  if (!user) redirect(`/${locale}/sign-in?next=${encodeURIComponent(`/${locale}/welcome`)}`);

  const { survey, welcomed } = await loadSurvey();
  if (welcomed) redirect(next);

  return (
    <main className="relative isolate flex min-h-[calc(100dvh-var(--nav-h))] items-center justify-center overflow-hidden px-2 py-6 md:px-4 md:py-12">
      <HeroBackground />
      <WelcomeFlow name={user.name ? firstNameOf(user) : null} next={next} branches={BRANCH_SLUGS} initial={survey} />
    </main>
  );
}
