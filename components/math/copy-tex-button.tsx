"use client";

import { useEffect, useState, type MouseEvent } from "react";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { Check, Copy } from "@/components/ui/icons";

/**
 * Copies a formula's LaTeX source. A round icon button; the icon turns into a
 * tick for a moment once the text is on the clipboard. Safe inside a link
 * card: the click does not follow the link.
 */
export function CopyTexButton({
  tex,
  small = false,
  className,
}: {
  tex: string;
  /** 28 px, to sit beside a card's round arrow; otherwise 32 px. */
  small?: boolean;
  className?: string;
}) {
  const t = useTranslations("common.equation");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    void navigator.clipboard
      ?.writeText(tex)
      .then(() => setCopied(true))
      .catch(() => {});
  };

  const label = copied ? t("copied") : t("copy");
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      title={label}
      data-copied={copied || undefined}
      className={clsx(
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] text-[var(--color-fg-2)] transition-[color,border-color,opacity] duration-[var(--duration-fast)] ease-out hover:border-[var(--color-cyan)] hover:text-[var(--color-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] data-[copied]:border-[var(--color-mint)] data-[copied]:text-[var(--color-mint)] motion-reduce:transition-none",
        small ? "size-7" : "size-8",
        className,
      )}
    >
      {copied ? <Check aria-hidden="true" size={14} /> : <Copy aria-hidden="true" size={14} />}
      <span className="sr-only" aria-live="polite">
        {copied ? label : ""}
      </span>
    </button>
  );
}
