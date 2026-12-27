import Link from "next/link";
import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import { getContentEntry } from "@/lib/content/fetch";
import { PHYSICISTS } from "@/lib/content/physicists";
import { HoverCard } from "./hover-card";

interface PhysicistLinkProps {
  slug: string;
  children?: ReactNode;
  /**
   * Show the short biography on hover (default). Turn off inside a
   * scrolling panel, which would cut the preview off at its edges.
   */
  preview?: boolean;
}

export async function PhysicistLink({
  slug,
  children,
  preview: showPreview = true,
}: PhysicistLinkProps) {
  const locale = await getLocale();
  const entry = await getContentEntry("physicist", slug, locale);
  if (!entry) {
    // A person of the registry with no published row yet: the page would be a
    // 404, so show the name without a link and keep the build going.
    if (PHYSICISTS.some((p) => p.slug === slug)) {
      console.warn(`PhysicistLink: "${slug}" has no published entry; shown as plain text`);
      return <>{children ?? slug.replace(/(^|-)([a-z])/g, (_, dash, c) => (dash ? " " : "") + c.toUpperCase())}</>;
    }
    throw new Error(`PhysicistLink: unknown slug "${slug}"`);
  }

  const name = entry.title;
  const oneLiner = entry.subtitle ?? "";
  const shortName =
    typeof entry.meta.shortName === "string" ? entry.meta.shortName : name;
  const born = typeof entry.meta.born === "string" ? entry.meta.born : "";
  const died = typeof entry.meta.died === "string" ? entry.meta.died : "";
  const nationality =
    typeof entry.meta.nationality === "string" ? entry.meta.nationality : "";

  const lifespan = [born, died].filter(Boolean).join(" – ");

  const preview = (
    <span className="block">
      <span className="block font-semibold text-[var(--color-fg-0)]">
        {name}
      </span>
      {(lifespan || nationality) && (
        <span className="block mt-0.5 text-[var(--color-fg-3)] text-xs">
          {[lifespan, nationality].filter(Boolean).join(" · ")}
        </span>
      )}
      {oneLiner && (
        <span className="block mt-1 text-[var(--color-fg-1)]">
          {oneLiner}
        </span>
      )}
    </span>
  );

  const link = (
    <Link
      href={`/physicists/${slug}`}
      className="underline decoration-[var(--color-fg-4)] underline-offset-[3px] transition-colors duration-[180ms] ease-out hover:text-[var(--color-cyan)] hover:decoration-[var(--color-cyan)]"
    >
      {children ?? shortName}
    </Link>
  );
  return showPreview ? <HoverCard content={preview}>{link}</HoverCard> : link;
}
