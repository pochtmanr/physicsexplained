import Link from "next/link";
import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import { getContentEntry } from "@/lib/content/fetch";
import { getEquation } from "@/lib/content/equations";
import { GLOSSARY } from "@/lib/content/glossary";
import { HoverCard } from "./hover-card";
import { localePath } from "@/lib/i18n-path";

interface TermProps {
  slug: string;
  children?: ReactNode;
  /**
   * Show the definition on hover (default). Turn off inside a scrolling
   * panel, which would cut the preview off at its edges.
   */
  preview?: boolean;
}

const LINK_CLASS =
  "underline decoration-dotted decoration-[var(--color-fg-4)] underline-offset-[3px] transition-colors duration-[180ms] ease-out hover:text-[var(--color-cyan)] hover:decoration-[var(--color-cyan)]";

export async function Term({ slug, children, preview: showPreview = true }: TermProps) {
  const locale = await getLocale();

  // 1. Try glossary first (existing behavior).
  const entry = await getContentEntry("glossary", slug, locale);
  if (entry) {
    const term = entry.title;
    const shortDefinition = entry.subtitle ?? "";

    const preview = (
      <span className="block">
        <span className="block font-semibold text-[var(--color-fg-0)]">
          {term}
        </span>
        {shortDefinition && (
          <span className="block mt-1 text-[var(--color-fg-1)]">
            {shortDefinition}
          </span>
        )}
      </span>
    );

    const link = (
      <Link href={`/dictionary/${slug}`} className={LINK_CLASS}>
        {children ?? term}
      </Link>
    );
    return showPreview ? <HoverCard content={preview}>{link}</HoverCard> : link;
  }

  // 2. Fall back to equations registry.
  const equation = getEquation(slug);
  if (equation) {
    return (
      <Link href={localePath(locale, `/equations/${slug}`)} className={LINK_CLASS}>
        {children ?? slug}
      </Link>
    );
  }

  // 3. A term of the registry with no published row yet: its page would be a
  //    404, so show the words without a link and keep the build going.
  if (GLOSSARY.some((term) => term.slug === slug)) {
    console.warn(`Term: "${slug}" is in GLOSSARY but has no published entry; shown as plain text`);
    return <>{children ?? slug}</>;
  }

  // 4. Neither registry contains the slug — fail loud at build time.
  throw new Error(
    `Term: unknown slug "${slug}" — not found in GLOSSARY or EQUATIONS`,
  );
}
