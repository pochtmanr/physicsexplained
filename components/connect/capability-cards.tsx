"use client";

import { useState, type ReactNode } from "react";
import clsx from "clsx";
import { CopyButton } from "@/components/connect/copy-button";
import surface from "@/components/sections/surface.module.css";
import { buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { ArrowRight } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";

export interface Capability {
  key: string;
  /** The card's icon, already drawn. */
  icon: ReactNode;
  title: string;
  text: string;
  /** Grid classes for a card that spans more than one column. */
  wide?: string;
  /** The pop-up: explanation, a prompt to try, what the assistant shows, pages on the site. */
  paragraphs: readonly string[];
  prompt: string;
  preview: ReactNode;
  /** A line under the preview saying whether it is a picture or running. */
  previewNote: string;
  links: readonly { href: string; label: string }[];
}

export interface CapabilityLabels {
  open: string;
  example: string;
  shows: string;
  related: string;
  close: string;
  copyPrompt: string;
  copied: string;
}

const LABEL = "text-xs font-medium text-[var(--color-fg-2)]";

/**
 * The "What it does" cards of /connect. Each card is one button; it opens the
 * site's dialog with a longer explanation, a prompt to copy, a preview of what
 * the assistant shows and links into the site. The dialog docks to the bottom
 * of a phone screen, traps focus and closes on Escape.
 */
export function CapabilityCards({ items, labels }: { items: readonly Capability[]; labels: CapabilityLabels }) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const open = items.find((item) => item.key === openKey) ?? null;

  return (
    <>
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-2 sm:grid-cols-2 md:gap-3 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.key} className={clsx("min-w-0", item.wide)}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpenKey(item.key)}
              className={clsx(
                surface.card,
                "group flex h-full w-full cursor-pointer flex-col p-5 text-start md:p-6",
                "transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-out",
                "hover:border-[var(--color-fg-3)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-0)]",
              )}
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--color-surface-2)] text-[var(--color-cyan)]">
                {item.icon}
              </span>
              <span className="mt-4 block text-base font-semibold text-[var(--color-fg-0)]">{item.title}</span>
              <span className="mt-1.5 block max-w-[60ch] text-sm leading-relaxed text-[var(--color-fg-1)]">{item.text}</span>
              <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm text-[var(--color-cyan)]">
                {labels.open}
                <ArrowRight
                  aria-hidden="true"
                  size={14}
                  className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5 motion-reduce:transition-none"
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog
        open={open !== null}
        onClose={() => setOpenKey(null)}
        title={open?.title ?? ""}
        variant="sheet"
        size="lg"
        closeLabel={labels.close}
      >
        {open ? (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-5 pt-1 md:grid-cols-2 md:gap-6">
            <div className="flex min-w-0 flex-col gap-4">
              {open.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-[15px] leading-relaxed text-[var(--color-fg-1)]">
                  {paragraph}
                </p>
              ))}

              <figure className="overflow-hidden rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)]">
                <figcaption className="flex items-center justify-between gap-3 py-2 ps-4 pe-2">
                  <span className={LABEL}>{labels.example}</span>
                  <CopyButton text={open.prompt} label={labels.copyPrompt} copiedLabel={labels.copied} />
                </figcaption>
                <p className="px-4 pb-4 text-[15px] leading-relaxed text-[var(--color-fg-0)]">{open.prompt}</p>
              </figure>

              {open.links.length > 0 ? (
                <div>
                  <p className={LABEL}>{labels.related}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {open.links.map(({ href, label }) => (
                      <li key={href}>
                        <Link href={href} className={buttonVariants({ variant: "ghost", size: "sm" })}>
                          {label}
                          <ArrowRight aria-hidden="true" size={14} className="rtl:-scale-x-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="min-w-0">
              <p className={LABEL}>{labels.shows}</p>
              <div className={clsx(surface.tray, "mt-2 p-2")}>{open.preview}</div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-fg-3)]">{open.previewNote}</p>
            </div>
          </div>
        ) : null}
      </Dialog>
    </>
  );
}
