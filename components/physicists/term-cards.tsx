import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import surface from "@/components/sections/surface.module.css";
import type { ContentEntry } from "@/lib/content/fetch";
import { getTermImage } from "@/lib/content/physicist-terms";

/**
 * Cards for dictionary terms: the name, the one-line definition, and the
 * article's own picture when it has one.
 */
export function TermCards({ terms }: { terms: readonly ContentEntry[] }) {
  return (
    <ul
      className={clsx(
        surface.tray,
        "not-prose m-0 grid list-none grid-cols-1 gap-2 p-2 md:grid-cols-2 md:p-3",
      )}
    >
      {terms.map((term) => {
        const image = getTermImage(term.meta);
        const drawing = image?.endsWith(".svg");
        return (
          <li key={term.slug} className="m-0 p-0">
            <Link
              href={`/dictionary/${term.slug}`}
              className={clsx(surface.card, "group flex h-full gap-4 p-4 md:p-5")}
            >
              <span className="min-w-0 flex-1">
                <span className="block text-lg leading-tight text-[var(--color-fg-0)] transition-colors first-letter:uppercase group-hover:text-[var(--color-cyan)] motion-reduce:transition-none">
                  {term.title}
                </span>
                {term.subtitle ? (
                  <span className="mt-2 line-clamp-3 text-sm leading-snug text-[var(--color-fg-1)]">
                    {term.subtitle}
                  </span>
                ) : null}
              </span>
              {image ? (
                <span className="block size-24 shrink-0 overflow-hidden rounded-[calc(var(--radius-tile)-4px)] bg-[var(--color-surface-2)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className={clsx(
                      "h-full w-full",
                      drawing ? "dictionary-illustration object-contain p-1" : "object-cover",
                    )}
                  />
                </span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
