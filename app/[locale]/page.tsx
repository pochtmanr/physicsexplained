import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { HeroSection } from "@/components/sections/hero-section";
import { BranchesSection } from "@/components/sections/branches-section";
import { PhysicsAskSection } from "@/components/sections/physics-ask-section";
import { PhysicistsSection } from "@/components/sections/physicists-section";
import { DictionarySection } from "@/components/sections/dictionary-section";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { SupportSection } from "@/components/sections/support-section";
import { PopularTopicsSection } from "@/components/sections/popular-topics-section";
import { BlogSection } from "@/components/sections/blog-section";
import { FaqSection } from "@/components/sections/faq-section";
import { JsonLd } from "@/components/seo/jsonld";
import {
  buildWebSiteJsonLd,
  buildOrganizationJsonLd,
  buildIosAppJsonLd,
} from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/page-metadata";

// Built once and refreshed hourly: the physicist and dictionary previews come
// from the database, and nothing here depends on the visitor.
export const revalidate = 3600;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.meta" });
  return buildPageMetadata({
    path: "/",
    locale,
    title: t("title"),
    // Brand first: the commonest way people reach the home page is by name.
    absoluteTitle: true,
    description: t("description"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd data={buildWebSiteJsonLd()} />
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildIosAppJsonLd()} />
      <HeroSection />
      <BranchesSection />
      <PhysicsAskSection />
      <PopularTopicsSection />
      <BlogSection />
      <PhysicistsSection />
      <DictionarySection />
      <PhilosophySection />
      <FaqSection />
      <SupportSection />
    </main>
  );
}
