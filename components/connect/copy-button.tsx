"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import clsx from "clsx";
import { buttonVariants, type ButtonVariant } from "@/components/ui/button";
import { ICON_CHIP, ICON_CHIP_OFF, ICON_CHIP_SIZE } from "@/components/ui/icon-chip";
import { Check, Copy } from "@/components/ui/icons";

/**
 * Puts a piece of text on the clipboard: an address, a command, a prompt.
 * With `children` it is a full button that names what it copies; without, a
 * round icon chip in the corner of the block it belongs to. Either way it
 * shows a tick for a moment once the text is copied.
 */
export function CopyButton({
  text,
  label,
  copiedLabel,
  variant = "primary",
  className,
  children,
}: {
  text: string;
  /** What the button does, for a pointer and for a screen reader. */
  label: string;
  copiedLabel: string;
  /** The look of the full button. Ignored by the icon chip. */
  variant?: ButtonVariant;
  className?: string;
  children?: React.ReactNode;
}) {
  const t = useTranslations("common.pages.connect.copy");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = () => {
    // Without the clipboard (a blocked permission, an insecure page) a prompt
    // holds the text, selected, to copy by hand.
    const byHand = () => window.prompt(t("failed"), text);
    if (!navigator.clipboard) return void byHand();
    void navigator.clipboard.writeText(text).then(() => setCopied(true), byHand);
  };

  const Icon = copied ? Check : Copy;
  const status = (
    <span className="sr-only" aria-live="polite">
      {copied ? copiedLabel : ""}
    </span>
  );

  if (children) {
    return (
      <button type="button" onClick={copy} className={clsx(buttonVariants({ variant, size: "cta" }), "cursor-pointer", className)}>
        <Icon aria-hidden="true" size={16} />
        {copied ? copiedLabel : children}
        {status}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      title={copied ? copiedLabel : label}
      data-copied={copied || undefined}
      className={clsx(
        ICON_CHIP,
        ICON_CHIP_OFF,
        ICON_CHIP_SIZE,
        "cursor-pointer data-[copied]:border-[var(--color-mint)] data-[copied]:text-[var(--color-mint)]",
        className,
      )}
    >
      <Icon aria-hidden="true" size={14} />
      {status}
    </button>
  );
}
