import type { Metadata } from "next";
import clsx from "clsx";
import { setRequestLocale } from "next-intl/server";
import { locales, defaultLocale } from "@/i18n/config";
import { SITE } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { buildAboutPageJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/jsonld";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/layout/page-hero";
import { SectionShell } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// The About page is written in English only, so other locales canonicalise here.
export const metadata: Metadata = buildPageMetadata({
  path: "/about",
  locale: defaultLocale,
  title: "About",
  description:
    "Physics.explained is a visual-first reader's guide to physics with live, accurate simulations, made by Simnetiq Ltd, an independent software studio.",
  realLocales: [defaultLocale],
});

const PROSE =
  "prose prose-invert max-w-none text-[var(--color-fg-0)] [&>p]:max-w-[68ch]";
const CONTACT_LABEL = "font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]";
const CONTACT_LINK =
  "mt-2 block font-mono text-sm text-[var(--color-fg-1)] transition-colors hover:text-[var(--color-cyan)]";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="pb-6 md:pb-10">
      <JsonLd data={buildAboutPageJsonLd(SITE.buildUrl("/about"))} />
      <PageHero
        eyebrow="§ 00 · ABOUT"
        title="WHO WE ARE"
        titleClassName="uppercase"
        intro="A small studio building a visual, honest reader's guide to physics."
      />

      <SectionShell tag={<>§&#8239;01</>} title="The idea">
        <div className={clsx(surface.card, "px-5 py-6 md:px-8 md:py-8")}>
          <div className={PROSE}>
            <p>
              Most physics writing either drowns you in equations or waves its
              hands until the math disappears. Neither works. We wanted a third
              option — explanations where the pictures do the heavy lifting, the
              equations show up only where they earn their keep, and every
              animation is physically accurate.
            </p>
            <p>
              Every scene on this site is a real simulation. Not a video, not a
              loop — the pendulums actually swing under{" "}
              <span className="font-mono">θ″ = −(g/L)·sin θ</span>, the orbits
              actually obey Kepler's laws. If you can see it, you can trust it.
            </p>
          </div>
        </div>
      </SectionShell>

      <SectionShell tag={<>§&#8239;02</>} title="The studio">
        <div className={clsx(surface.card, "px-5 py-6 md:px-8 md:py-8")}>
          <div className={PROSE}>
            <p>
              Physics.explained is made by{" "}
              <a href={`${SITE.company.url}/`} target="_blank" rel="noopener">
                {SITE.company.name}
              </a>
              , a small independent studio working on tools and writing at the
              edge of science, design, and code.
            </p>
            <p>
              The project is open source under MIT. No tracking, no ads, no
              paywall. If you want to fund more branches, corrections, or
              translations — say hi below.
            </p>
          </div>
        </div>
      </SectionShell>

      <SectionShell
        id="contact"
        tag={<>§&#8239;03</>}
        title="Contact"
        layout="split-start"
        intro="Spotted an error? Have a branch you'd like to see next? Want to collaborate? Drop us a line."
        actions={
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <div className={CONTACT_LABEL}>DIRECT</div>
              <a href={`mailto:${SITE.company.email}`} className={CONTACT_LINK}>
                {SITE.company.email}
              </a>
            </div>
            <div>
              <div className={CONTACT_LABEL}>ELSEWHERE</div>
              <a
                href="https://x.com/simnetiq"
                target="_blank"
                rel="noopener"
                className={CONTACT_LINK}
              >
                @simnetiq on X
              </a>
            </div>
          </div>
        }
      >
        <div className={clsx(surface.card, "px-4 py-5 md:px-6 md:py-6")}>
          <ContactForm />
        </div>
      </SectionShell>
    </main>
  );
}
