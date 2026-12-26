import clsx from "clsx";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Gamepad2 } from "@/components/ui/icons";
import surface from "@/components/sections/surface.module.css";
import { getPlayground } from "@/app/[locale]/play/_components/playground-meta";
import { localePath } from "@/lib/i18n-path";

interface Props {
  /** Slug of a playground in `PLAYGROUNDS`. */
  slug: string;
  locale: string;
  className?: string;
}

/**
 * A card that sends the reader from an article to the playground on the same
 * subject. Renders nothing for an unknown slug.
 */
export async function PlaygroundLink({ slug, locale, className }: Props) {
  if (!getPlayground(slug)) return null;
  const t = await getTranslations({ locale, namespace: "play" });
  const tc = await getTranslations({ locale, namespace: "common.playgroundLink" });

  return (
    <Link
      href={localePath(locale, `/play/${slug}`)}
      className={clsx(
        surface.card,
        surface.tonePlay,
        "group my-4 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 p-4 outline-none sm:gap-x-4 md:p-5",
        "focus-visible:ring-2 focus-visible:ring-[var(--color-magenta)]/50 active:translate-y-px motion-reduce:transition-none",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] text-[var(--color-magenta)]"
      >
        <Gamepad2 size={20} />
      </span>
      <span className="min-w-0">
        <span className="ui-eyebrow block text-[11px] text-[var(--color-fg-2)]">{tc("eyebrow")}</span>
        <span className="mt-0.5 block text-base leading-snug text-[var(--color-fg-0)] md:text-lg">
          {t(`${slug}.title`)}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] text-[var(--color-fg-2)] transition-[transform,color,border-color] duration-[var(--duration-fast)] group-hover:-rotate-45 group-hover:border-[var(--color-magenta)] group-hover:text-[var(--color-magenta)] motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:rotate-45"
      >
        <ArrowRight size={14} />
      </span>
      {/* The description takes the card's full width, starting under the
          icon, and stops after three lines. */}
      <span className="col-span-3 line-clamp-3 text-sm leading-relaxed text-[var(--color-fg-2)]">
        {t(`${slug}.indexCardDescription`)}
      </span>
    </Link>
  );
}
