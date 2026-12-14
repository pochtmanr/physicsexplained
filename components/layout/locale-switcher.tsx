"use client";

import { Languages } from "lucide-react";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/config";
import { buttonVariants } from "@/components/ui/button";

// Each language is named in itself, so a reader who cannot read the current
// page can still find their own.
export const LOCALE_LABELS: Record<string, { code: string; name: string }> = {
  en: { code: "EN", name: "English" },
  he: { code: "עב", name: "עברית" },
};

interface LocaleSwitcherProps {
  /**
   * `keycap`: a small nav key showing the other language's code.
   * `text`: a plain text link with the language's name (footer).
   * Anything else is passed through `className` on a bare link (menu rows).
   */
  variant?: "keycap" | "text" | "bare";
  className?: string;
  onNavigate?: () => void;
}

/**
 * A single link to the same page in the other language. With two locales a
 * dropdown is one tap too many; if a third is routed this needs a list again.
 */
export function LocaleSwitcher({
  variant = "keycap",
  className,
  onNavigate,
}: LocaleSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();

  const target = (locales.find((l) => l !== locale) ?? locales[0]) as Locale;
  const label = LOCALE_LABELS[target] ?? {
    code: target.toUpperCase(),
    name: target,
  };

  const classes =
    variant === "keycap"
      ? buttonVariants({
          variant: "ghost",
          size: "sm",
          className: `nav-link ${className ?? ""}`,
        })
      : variant === "text"
        ? `nav-link inline-flex items-center gap-2 ${className ?? ""}`
        : `nav-link ${className ?? ""}`;

  return (
    <Link
      href={pathname}
      locale={target}
      lang={target}
      hrefLang={target}
      aria-label={label.name}
      title={label.name}
      onClick={onNavigate}
      className={classes}
    >
      {variant === "keycap" ? (
        <span>{label.code}</span>
      ) : (
        <>
          <Languages aria-hidden="true" size={14} strokeWidth={1.5} />
          <span>{label.name}</span>
        </>
      )}
    </Link>
  );
}
