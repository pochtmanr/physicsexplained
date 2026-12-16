import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { pageSlots } from "@/lib/pagination";

interface Props {
  page: number;
  pages: number;
  /** The URL of a page of the list. */
  href: (page: number) => string;
  labels: {
    /** Accessible name of the whole control. */
    nav: string;
    previous: string;
    next: string;
    /** Accessible name of one page number, e.g. "Page 4". */
    page: (page: number) => string;
    /** Shown between Previous and Next on phones, e.g. "PAGE 4 / 19". */
    status: string;
  };
}

const ITEM =
  "inline-flex h-10 min-w-10 items-center justify-center rounded-full border px-2 text-sm font-medium tabular-nums " +
  "transition-[border-color,background-color,color] duration-[var(--duration-fast)] ease-out motion-reduce:transition-none " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]";

const STEP =
  "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap " +
  "transition-[border-color,background-color,color] duration-[var(--duration-fast)] ease-out motion-reduce:transition-none " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]";

const IDLE =
  "border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)] text-[var(--color-fg-1)] " +
  "hover:border-[var(--color-cyan)] hover:text-[var(--color-fg-0)]";

const OFF = "border-transparent text-[var(--color-fg-3)] opacity-50";

/**
 * Page numbers for a long list: Previous, a row of numbers with the current
 * page marked, Next. Any page is one tap away from the first and the last.
 *
 * On phones the numbers take the full width (a shorter row) and Previous and
 * Next sit under them, big enough for a thumb; from `sm` it is one row.
 */
export function Pagination({ page, pages, href, labels }: Props) {
  if (pages <= 1) return null;

  const numbers = (siblings: number, className: string) => (
    <ol className={clsx("items-center justify-center gap-1", className)}>
      {pageSlots(page, pages, siblings).map((slot, i) =>
        slot === "gap" ? (
          <li
            key={`gap-${i}`}
            aria-hidden="true"
            className="inline-flex h-10 w-6 items-center justify-center text-sm text-[var(--color-fg-3)] sm:w-10"
          >
            …
          </li>
        ) : (
          <li key={slot}>
            {slot === page ? (
              <span
                aria-current="page"
                aria-label={labels.page(slot)}
                className={clsx(
                  ITEM,
                  "border-[var(--color-cyan)] bg-[color-mix(in_srgb,var(--color-cyan)_var(--toggle-active-tint,14%),transparent)] text-[var(--color-cyan)]",
                )}
              >
                {slot}
              </span>
            ) : (
              <Link
                href={href(slot)}
                aria-label={labels.page(slot)}
                className={clsx("nav-link", ITEM, IDLE)}
              >
                {slot}
              </Link>
            )}
          </li>
        ),
      )}
    </ol>
  );

  const previous = (
    <>
      <ArrowLeft aria-hidden="true" size={14} className="shrink-0 rtl:-scale-x-100" />
      <span>{labels.previous}</span>
    </>
  );
  const next = (
    <>
      <span>{labels.next}</span>
      <ArrowRight aria-hidden="true" size={14} className="shrink-0 rtl:-scale-x-100" />
    </>
  );

  return (
    <nav
      aria-label={labels.nav}
      className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-2 gap-y-3 px-1 pt-3 md:px-2 md:pt-4"
    >
      {/* Phones: a shorter row of numbers across the top. */}
      {numbers(1, "col-span-3 flex sm:hidden")}

      <div className="flex justify-start">
        {page > 1 ? (
          <Link href={href(page - 1)} rel="prev" className={clsx("nav-link", STEP, IDLE)}>
            {previous}
          </Link>
        ) : (
          <span aria-disabled="true" className={clsx(STEP, OFF)}>
            {previous}
          </span>
        )}
      </div>

      {numbers(2, "hidden sm:flex")}
      <p className="text-center ui-eyebrow text-xs tabular-nums text-[var(--color-fg-3)] sm:hidden">
        {labels.status}
      </p>

      <div className="flex justify-end">
        {page < pages ? (
          <Link href={href(page + 1)} rel="next" className={clsx("nav-link", STEP, IDLE)}>
            {next}
          </Link>
        ) : (
          <span aria-disabled="true" className={clsx(STEP, OFF)}>
            {next}
          </span>
        )}
      </div>
    </nav>
  );
}
