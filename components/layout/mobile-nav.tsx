"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, User, BookOpen, Search, Sun, Moon, Sparkles, Gamepad2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { BRANCHES } from "@/lib/content/branches";
import { useFocusTrap } from "@/lib/hooks/use-focus-trap";
import { applyTheme, useTheme } from "@/lib/theme";
import { Logo } from "./logo";

// Bare icon control — no keycap body, just the glyph. The burger / close
// triggers read as plain marks that tint cyan on hover, rather than boxed
// buttons competing with the wordmark beside them. 2.75rem square: a full
// touch target on its own.
const ICON_BTN =
  "inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] " +
  "text-[var(--color-fg-1)] transition-colors duration-[var(--duration-fast)] ease-out " +
  "hover:text-[var(--color-cyan)] active:translate-y-px " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]";

// Keycap chrome for the menu rows. These are full-width panels with their own
// internal layout (space-between, icon + label), not centered pills, so the
// bevel is applied directly with the shared shadow tokens rather than through
// the centered `Button` component — same look the topic-nav panels use.
const ROW_BASE =
  "nav-link rounded-[var(--radius-control)] min-h-12 " +
  "transition-[box-shadow,background-color,border-color,color,transform] " +
  "duration-[var(--duration-fast)] ease-out active:translate-y-px " +
  "active:shadow-[inset_0_2px_4px_-1px_rgb(0_0_0/0.35)] motion-reduce:transition-none " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]";
const ROW_GHOST =
  "border border-[var(--color-fg-4)] bg-[var(--color-bg-1)] text-[var(--color-fg-0)] " +
  "shadow-[var(--shadow-control)] hover:border-[var(--color-cyan-dim)] " +
  "hover:text-[var(--color-cyan-dim)] hover:shadow-[var(--shadow-control-hover)]";
const ROW_PRIMARY =
  "border border-[var(--color-cyan)] bg-[var(--color-cyan)] text-[var(--color-on-accent)] " +
  "shadow-[var(--shadow-control-primary)] " +
  "hover:bg-[color-mix(in_srgb,var(--color-cyan)_90%,var(--accent-hover-mix))] " +
  "hover:shadow-[var(--shadow-control-primary-hover)]";
// Pressed-in keycap for the selected theme — cyan surface + inset shadow, the
// inverse of the raised resting bevel (mirrors the shared button ACTIVE token).
const ROW_ACTIVE =
  "border border-[var(--color-cyan)] text-[var(--color-cyan)] " +
  "bg-[color-mix(in_srgb,var(--color-cyan)_var(--toggle-active-tint),transparent)] " +
  "shadow-[inset_0_2px_4px_-1px_color-mix(in_srgb,var(--color-cyan)_35%,transparent)]";

const ROW_LABEL = "font-mono text-xs uppercase tracking-wider";
const SECTION_LABEL =
  "mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-cyan-dim)]";

export function MobileNav() {
  const tNav = useTranslations("common.nav");
  const tBranches = useTranslations("home.branches");
  const tSearch = useTranslations("common.search");
  const tTheme = useTranslations("common.theme");

  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const pathname = usePathname();

  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(panelRef, open, closeRef);

  // Lock the page behind the menu, and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Any navigation closes the menu, including back/forward.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Widening past the menu's breakpoint while it is open must not leave the
  // page scroll-locked behind a menu that CSS has just hidden.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 900px)");
    const onChange = () => {
      if (wide.matches) setOpen(false);
    };
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, [open]);

  const close = () => setOpen(false);

  const openSearch = () => {
    close();
    // Wait for the menu to close and hand focus back before the search
    // dialog takes it.
    setTimeout(() => {
      document.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "k",
          metaKey: true,
          bubbles: true,
        }),
      );
    }, 120);
  };

  const items = tBranches.raw("items") as Record<
    string,
    { title: string; subtitle: string } | undefined
  >;

  const themes = [
    { value: "light", label: tTheme("light"), Icon: Sun },
    { value: "dark", label: tTheme("dark"), Icon: Moon },
  ] as const;

  const sections = [
    { href: "/physicists", label: tNav("physicists"), Icon: User },
    { href: "/dictionary", label: tNav("dictionary"), Icon: BookOpen },
    { href: "/play", label: tNav("play"), Icon: Gamepad2 },
  ] as const;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={tNav("openMenu")}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`${ICON_BTN} -me-3 min-[900px]:hidden`}
      >
        <Menu aria-hidden="true" size={22} strokeWidth={1.5} />
      </button>

      {/* The menu uses display:none when closed (not opacity:0) so iOS 26
          Safari's Liquid Glass tinting algorithm can't sample its dark
          bg and paint the bottom toolbar dark on every page. The entrance
          animation replays each time `hidden` comes off. */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={tNav("menu")}
        hidden={!open}
        className="menu-enter fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[var(--color-bg-0)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] min-[900px]:hidden"
      >
        <div className="sticky top-0 z-10 border-b border-[var(--color-fg-4)]/40 bg-[var(--color-bg-0)]">
          <div className="flex h-[var(--nav-h)] w-full items-center justify-between gap-4 px-6 md:px-8">
            <Link
              href="/"
              onClick={close}
              aria-label={tNav("homeAriaLabel")}
              className="nav-link inline-flex items-center gap-1 font-display text-base leading-none tracking-tight whitespace-nowrap md:text-lg"
            >
              <Logo className="h-4 w-auto md:h-5" />
              <div>
                <span className="text-[var(--color-fg-0)]">Physics.</span>
                <span className="text-[var(--color-cyan)]">explained</span>
              </div>
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={tNav("closeMenu")}
              className={`${ICON_BTN} -me-3`}
            >
              <X aria-hidden="true" size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[640px] px-6 py-6 md:max-w-3xl md:px-8 md:py-10">
          <Link
            href="/ask"
            onClick={close}
            className={`flex items-center gap-3 px-4 py-3 ${ROW_LABEL} ${ROW_BASE} ${ROW_PRIMARY}`}
          >
            <Sparkles aria-hidden="true" size={16} strokeWidth={1.5} />
            {tNav("ask")}
          </Link>

          <div className={`mt-8 ${SECTION_LABEL}`}>{tBranches("tag")}</div>
          <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {BRANCHES.map((b) => {
              const isComingSoon = b.status === "coming-soon";
              const item = items[b.slug];
              const title = item?.title ?? b.title;
              return (
                <li key={b.slug}>
                  <Link
                    href={`/${b.slug}`}
                    onClick={close}
                    className={`group flex h-full items-center justify-between px-4 py-3 ${ROW_BASE} ${ROW_GHOST}`}
                  >
                    <div className="flex min-w-0 items-baseline gap-3">
                      <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-[var(--color-cyan-dim)]">
                        {b.eyebrow}
                      </span>
                      <span
                        className={`truncate ${ROW_LABEL} ${
                          isComingSoon
                            ? "text-[var(--color-fg-3)]"
                            : "text-[var(--color-fg-0)]"
                        }`}
                      >
                        {title}
                      </span>
                    </div>
                    {isComingSoon ? (
                      <span className="ms-3 shrink-0 border border-[var(--color-magenta)] px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-magenta)]">
                        {tBranches("comingSoon")}
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="ms-3 inline-flex h-5 w-5 shrink-0 items-center justify-center text-base text-[var(--color-fg-3)] group-hover:text-[var(--color-cyan)] rtl:-scale-x-100"
                      >
                        →
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className={`mt-8 ${SECTION_LABEL}`}>{tNav("explore")}</div>
          <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {sections.map(({ href, label, Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={close}
                  className={`flex items-center gap-3 px-4 py-3 ${ROW_LABEL} ${ROW_BASE} ${ROW_GHOST}`}
                >
                  <Icon aria-hidden="true" size={16} strokeWidth={1.5} />
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={openSearch}
                className={`flex w-full items-center gap-3 px-4 py-3 ${ROW_LABEL} ${ROW_BASE} ${ROW_GHOST}`}
              >
                <Search aria-hidden="true" size={16} strokeWidth={1.5} />
                {tSearch("triggerText")}
              </button>
            </li>
          </ul>

          <div className="mt-8 md:max-w-[calc(50%-0.25rem)]">
            <div>
              <div className={SECTION_LABEL}>{tTheme("initial")}</div>
              <div className="grid grid-cols-2 gap-2">
                {themes.map(({ value, label, Icon }) => {
                  const isActive = theme === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => applyTheme(value)}
                      aria-pressed={isActive}
                      className={`flex items-center justify-center gap-2 px-4 py-3 ${ROW_LABEL} ${ROW_BASE} ${
                        isActive ? ROW_ACTIVE : ROW_GHOST
                      }`}
                    >
                      <Icon aria-hidden="true" size={16} strokeWidth={1.5} />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="h-8" />
        </div>
      </div>
    </>
  );
}
