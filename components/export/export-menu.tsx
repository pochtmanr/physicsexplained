"use client";

import { clsx } from "clsx";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Check, Copy, FileText, Play, Sparkles } from "@/components/ui/icons";
import { ICON_CHIP, ICON_CHIP_OFF, ICON_CHIP_ON } from "@/components/ui/icon-chip";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/config";
import { copyLater } from "@/lib/export/copy";
import { assistantLinks, exportLinks } from "@/lib/export/links";
import { lessonPromptWithText } from "@/lib/export/prompts";

const ROW =
  "flex h-11 w-full items-center gap-2.5 rounded-[10px] px-3 text-start text-sm text-[var(--color-fg-0)] outline-none " +
  "transition-colors duration-[var(--duration-fast)] motion-reduce:transition-none " +
  "hover:bg-[color-mix(in_srgb,var(--color-fg-4)_40%,transparent)] focus-visible:bg-[color-mix(in_srgb,var(--color-fg-4)_40%,transparent)] " +
  "active:bg-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]";
const ICON = "shrink-0 text-[var(--color-cyan)]";

/** How long "Copied" shows before the control goes back to rest. */
const NOTICE_MS = 1600;
const MENU_WIDTH = 248;
const EDGE = 8;

/**
 * The Present button of an article's header: class mode, the printable
 * sheet, the Markdown copy, and ways to hand the article to an assistant.
 * Shows only on topic and dictionary pages (it reads the path). The menu is
 * drawn on the page, not inside the header card, which clips what overflows.
 */
export function ExportMenu({ className }: { className?: string }) {
  const t = useTranslations("common.export");
  const locale = useLocale() as Locale;
  const links = exportLinks(usePathname() ?? "", locale);
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<CSSProperties>({});
  const [notice, setNotice] = useState<"copied" | "failed" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const menuId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const close = useCallback((refocus: boolean) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  }, []);

  const toggle = () => {
    if (open) return close(false);
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    // Under the button, its end edge on the button's, kept inside the window.
    const rtl = document.documentElement.dir === "rtl";
    const wanted = rtl ? rect.left : rect.right - MENU_WIDTH;
    const left = Math.max(EDGE, Math.min(window.innerWidth - MENU_WIDTH - EDGE, wanted));
    setPlace({ position: "fixed", top: rect.bottom + 6, left, width: MENU_WIDTH });
    setOpen(true);
  };

  // Focus the first row on open; a press elsewhere, a scroll or a resize closes.
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !triggerRef.current?.contains(target)) close(false);
    };
    const away = () => close(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", away, { passive: true });
    window.addEventListener("resize", away);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", away);
      window.removeEventListener("resize", away);
    };
  }, [open, close]);

  if (!links) return null;

  const onMenuKey = (e: KeyboardEvent) => {
    const rows = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    const at = rows.indexOf(document.activeElement as HTMLElement);
    if (e.key === "Escape") {
      e.preventDefault();
      // Only the menu, not the page's other Escape handlers.
      e.stopPropagation();
      close(true);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      rows[(at + step + rows.length) % rows.length]?.focus();
    } else if (e.key === "Tab") {
      close(false);
    }
  };

  const copyForAi = async () => {
    close(true);
    const markdown = fetch(links.markdown).then((res) => {
      if (!res.ok) throw new Error(`Markdown ${res.status}`);
      return res.text();
    });
    const ok = await copyLater(markdown.then((text) => lessonPromptWithText(locale, text)));
    setNotice(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(null), NOTICE_MS);
  };

  const assistants = open
    ? assistantLinks(locale, `${window.location.origin}${links.markdown}`)
    : null;
  const label = notice === "copied" ? t("copied") : notice === "failed" ? t("copyFailed") : t("menu");

  return (
    <div className={className}>
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-label={t("menuLabel")}
        title={t("menuLabel")}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        className={clsx(
          ICON_CHIP,
          "h-8 px-3",
          open || notice === "copied" ? ICON_CHIP_ON : ICON_CHIP_OFF,
          notice === "failed" && "!border-[var(--color-magenta)] !text-[var(--color-magenta)]",
        )}
      >
        {notice === "copied" ? (
          <Check size={14} aria-hidden="true" />
        ) : (
          <Play size={14} aria-hidden="true" />
        )}
        <span>{label}</span>
      </button>

      {open
        ? createPortal(
            <div
              ref={menuRef}
              id={menuId}
              role="menu"
              aria-label={t("menuLabel")}
              onKeyDown={onMenuKey}
              style={place}
              className="popup-panel-enter z-40 rounded-[14px] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)] [[data-theme=light]_&]:bg-[var(--color-surface-raised)] p-1 shadow-[var(--shadow-raised)]"
            >
              <Link href={links.present} role="menuitem" className={ROW} onClick={() => close(false)}>
                <Play size={16} aria-hidden="true" className={ICON} />
                {t("present")}
              </Link>
              <Link href={links.handout} role="menuitem" className={ROW} onClick={() => close(false)}>
                <FileText size={16} aria-hidden="true" className={ICON} />
                {t("handout")}
              </Link>
              <a
                href={links.markdown}
                download={links.filename}
                role="menuitem"
                className={ROW}
                onClick={() => close(false)}
              >
                <FileText size={16} aria-hidden="true" className={ICON} />
                {t("markdown")}
              </a>
              <div role="separator" className="mx-2 my-1 h-px bg-[var(--color-fg-4)]" />
              <button type="button" role="menuitem" onClick={copyForAi} className={ROW}>
                <Copy size={16} aria-hidden="true" className={ICON} />
                {t("copyAi")}
              </button>
              <a
                href={assistants?.claude}
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                className={ROW}
                onClick={() => close(false)}
              >
                <Sparkles size={16} aria-hidden="true" className={ICON} />
                <span className="flex-1">{t("openClaude")}</span>
                <ArrowUpRight size={14} aria-hidden="true" className="text-[var(--color-fg-3)] rtl:-scale-x-100" />
              </a>
              <a
                href={assistants?.chatgpt}
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                className={ROW}
                onClick={() => close(false)}
              >
                <Sparkles size={16} aria-hidden="true" className={ICON} />
                <span className="flex-1">{t("openChatgpt")}</span>
                <ArrowUpRight size={14} aria-hidden="true" className="text-[var(--color-fg-3)] rtl:-scale-x-100" />
              </a>
            </div>,
            document.body,
          )
        : null}

      <span role="status" className="sr-only">
        {notice ? label : ""}
      </span>
    </div>
  );
}
