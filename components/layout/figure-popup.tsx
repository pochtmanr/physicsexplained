"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { clsx } from "clsx";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import { splitCaption } from "@/lib/content/figure-caption";
import { SaveButton } from "@/components/saved/save-button";
import { ShareButton } from "@/components/saved/share-button";
import { ICON_CHIP, ICON_CHIP_OFF, ICON_CHIP_SIZE } from "@/components/ui/icon-chip";
import { figureTextScale } from "@/components/physics/_shared/scene-tokens";

export interface FigurePopupProps {
  /**
   * "FIG.01 — the pendulum. How it works…" style caption: the number goes in
   * the header bar, the title and the whole text above the figure.
   */
  caption?: string;
  /** Close the popup */
  onClose: () => void;
  /**
   * Receives the element the figure should be moved into (null on unmount).
   * `<SceneCard>` appends its scene host here.
   */
  slotRef: (el: HTMLDivElement | null) => void;
  /** Reports the height in px available to the figure, and again on resize. */
  onAvailableHeight?: (height: number) => void;
  /**
   * Explanation shown with the figure, always: beside it when the window is
   * wide, under it in the same scroll otherwise, so on a phone the figure has
   * the screen first.
   */
  guide?: ReactNode;
  /**
   * Size multiplier for the figure (see `figureScale`); the popup's own text
   * and the guide follow the damped `figureTextScale`. Default 1.
   */
  scale?: number;
  /** Saved-item key of this figure; adds a bookmark to the header bar. */
  saveKey?: string | null;
  /** The figure's anchor on its page; adds Share to the header bar. */
  anchor?: string | null;
}

/**
 * Where the guide sits beside the figure instead of under it. Must match the
 * media query on `.figure-popup-body` in globals.css. A phone held sideways
 * is not in it: its width goes to the figure, and the guide follows below.
 */
export const GUIDE_BESIDE_QUERY = "(min-width: 1024px), (min-width: 900px) and (max-height: 760px)";

/**
 * The most of the screen the text above a figure may take from it. Past this
 * the figure keeps its size and the view scrolls.
 */
const INTRO_MAX_SHARE = 0.35;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-view overlay for a single figure: nearly the whole window on desktop,
 * the whole screen on phones and tablets. Rendered through a portal to <body> so it
 * escapes the article column's overflow/stacking context. The figure itself
 * is not rendered here — its live DOM is moved into the slot by `<SceneCard>`,
 * so the scene keeps its state.
 */
export function FigurePopup({
  caption,
  onClose,
  slotRef,
  onAvailableHeight,
  guide,
  scale = 1,
  saveKey,
  anchor,
}: FigurePopupProps) {
  const t = useTranslations("scenes.card");
  const tGuide = useTranslations("scenes.guide");
  const [mounted, setMounted] = useState(false);
  // Beside the figure (its own column) or stacked (more cards under the
  // figure's, in the same scroll).
  const [guideBeside, setGuideBeside] = useState(true);
  const panelRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const { tag, title, text } = splitCaption(caption ?? "");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const query = window.matchMedia(GUIDE_BESIDE_QUERY);
    const update = () => setGuideBeside(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  // Escape closes; Tab stays inside the dialog.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!panel.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Lock background scroll while open (with scrollbar-width compensation).
  useEffect(() => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbarWidth}px`;
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, []);

  // Move focus to the close button on open.
  useEffect(() => {
    if (mounted) closeRef.current?.focus();
  }, [mounted]);

  // Tell the figure how much height it has. Measured on the scroll area (a
  // fixed-size box), not on the slot, whose height follows its content.
  useEffect(() => {
    const area = areaRef.current;
    if (!mounted || !area || !onAvailableHeight) return;
    const report = () => {
      const style = getComputedStyle(area);
      const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      const height = area.clientHeight - padding;
      const intro = Math.min(introRef.current?.offsetHeight ?? 0, height * INTRO_MAX_SHARE);
      onAvailableHeight(Math.max(0, height - intro));
    };
    report();
    const ro = new ResizeObserver(report);
    ro.observe(area);
    // The text above the figure gets taller when its column gets narrower.
    if (introRef.current) ro.observe(introRef.current);
    return () => ro.disconnect();
  }, [mounted, onAvailableHeight]);

  if (!mounted) return null;

  // The figure re-fits by itself when the guide moves between beside and
  // under: it watches its own width, and the scroll area reports its height.
  const guidePanel =
    guide ? (
      <aside
        aria-label={tGuide("title")}
        // Focusable so the keyboard can scroll it.
        tabIndex={0}
        data-flow={guideBeside ? "beside" : "stacked"}
        className="figure-popup-guide outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-cyan)]/50"
      >
        {guide}
      </aside>
    ) : null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center lg:p-4 motion-safe:animate-[fadeIn_0.15s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-label={caption ?? t("figure")}
    >
      <div
        className="absolute inset-0 bg-[var(--color-bg-0)]/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        // The width cap keeps figure and guide together on very wide screens.
        // Read by `.figure-popup-panel` in globals.css to size all text inside.
        style={
          {
            "--figure-scale": scale,
            "--figure-text-scale": figureTextScale(scale),
          } as CSSProperties
        }
        className={`figure-popup-panel popup-panel-enter relative flex h-dvh w-screen flex-col lg:h-[92dvh] lg:w-[96vw] lg:max-w-[1960px] border-[var(--color-fg-4)] bg-[var(--color-bg-1)] shadow-2xl lg:rounded-[var(--radius-shell)] lg:border`}
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[var(--color-fg-4)] px-4 py-3 lg:px-6">
          <span className="min-w-0 flex-1 truncate font-mono text-xs uppercase tracking-wider text-[var(--color-fg-2)]">
            {tag || t("figure")}
          </span>
          <div className="-my-1.5 flex shrink-0 items-center gap-1.5">
            {anchor ? <ShareButton anchor={anchor} title={[tag, title].filter(Boolean).join(" — ")} /> : null}
            {saveKey ? <SaveButton itemKey={saveKey} /> : null}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t("close")}
              title={t("close")}
              className={clsx(ICON_CHIP, ICON_CHIP_SIZE, ICON_CHIP_OFF)}
            >
              <X size={14} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="figure-popup-body">
          <div
            ref={areaRef}
            // Same inset as the guide column, so the cards on both sides line up.
            className="min-h-0 min-w-0 flex-1 overflow-auto p-3 [scrollbar-width:thin]"
          >
            <div className="flex min-h-full flex-col">
            {title ? (
              // Offset height includes the bottom padding, so the gap to the
              // figure is part of what is reported as taken.
              <div ref={introRef} className="shrink-0 px-1 pb-3">
                <h2 className="text-base font-medium leading-snug text-[var(--color-fg-0)]">
                  {title}
                </h2>
                {text ? (
                  <p className="mt-1 max-w-[80ch] text-sm leading-relaxed text-[var(--color-fg-2)]">
                    {text}
                  </p>
                ) : null}
              </div>
            ) : null}
            {/* `flex-1` + the host's `m-auto`: a figure that fits is centred,
                one that does not scrolls from its top instead of being cut off. */}
            <div ref={slotRef} className="flex w-full flex-1" />
            </div>
            {/* Stacked: the guide's cards follow the figure's in one scroll,
                so the figure keeps the whole screen until the reader scrolls. */}
            {guideBeside ? null : guidePanel}
          </div>
          {guideBeside ? guidePanel : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}
