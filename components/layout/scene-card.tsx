"use client";
import clsx from "clsx";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useTranslations } from "next-intl";
import { Maximize2 } from "lucide-react";
import surface from "@/components/sections/surface.module.css";
import { splitCaption } from "@/lib/content/figure-caption";
import { FigurePopup } from "@/components/layout/figure-popup";
import { FigureMoreMenu } from "@/components/layout/figure-more-menu";
import { SaveButton } from "@/components/saved/save-button";
import { ShareButton } from "@/components/saved/share-button";
import { ICON_CHIP, ICON_CHIP_OFF, ICON_CHIP_SIZE } from "@/components/ui/icon-chip";
import { usePathname } from "@/i18n/navigation";
import { figureAnchor, figureIdFromTag, figureKey } from "@/lib/saved/keys";
import { Reveal } from "@/components/layout/reveal";
import { FigureLinkProvider } from "@/components/physics/_shared/figure-link";
import {
  SceneViewContext,
  figureScale,
  type SceneView,
} from "@/components/physics/_shared/scene-tokens";

export interface SceneCardProps {
  /**
   * "FIG.01 — the pendulum. How it works…" style caption. The card shows the
   * number and title; the rest is for the full view.
   */
  caption?: string;
  /** Scene content (usually a canvas or JSXGraph container) */
  children: ReactNode;
  /** Optional HUD slot rendered in the bottom-right corner */
  hud?: ReactNode;
  /** Additional className on the card wrapper */
  className?: string;
  /** Allow expanding the figure into a fullscreen popup (default: true) */
  expandable?: boolean;
  /**
   * Explanation of the figure, always shown with it in full view (see
   * `<FigureGuide>`).
   */
  guide?: ReactNode;
}

// useLayoutEffect warns during server rendering; the effect is client-only.
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Frame around a figure: a rounded card with the caption and buttons on top
 * and the scene in a sunken well. The buttons: Share, Save and Expand; on a
 * phone, Share and Save fold into one ⋯ menu.
 *
 * The scene always stays at one place in the React tree, inside the host
 * `<div>` below. Opening the full view moves that DOM node into the popup;
 * closing moves it back. Nothing is unmounted, so slider values, playback
 * time and JSXGraph boards survive, and the scene mounts exactly once.
 * Scenes learn that they are expanded, and how much height they may use,
 * through `SceneViewContext` (read by `useSceneSize`).
 *
 * This relies on the popup being inside the React root's container, which
 * holds in this app (the App Router root is `document`, the popup is in
 * <body>): React delivers events by listening on the root container, so a
 * node moved outside it would stop responding.
 */
export function SceneCard({
  caption,
  children,
  hud,
  className,
  expandable = true,
  guide,
}: SceneCardProps) {
  const t = useTranslations("scenes.card");
  const { tag, title } = splitCaption(caption ?? "");
  const hasGuide = expandable && Boolean(guide);
  const pathname = usePathname();
  // Numbered figures on a topic page can be saved and linked to.
  const figureId = figureIdFromTag(tag);
  const anchor = expandable && figureId ? figureAnchor(figureId) : null;
  const saveKey = expandable ? figureKey(pathname ?? "", tag) : null;
  const shareTitle = [tag, title].filter(Boolean).join(" — ") || undefined;
  // Both Save and Share: one ⋯ for the two on a phone.
  const folded = Boolean(saveKey && anchor);
  // How many chips the top row holds, on a phone and from `sm` up. The
  // caption keeps clear of them.
  const extras = (saveKey ? 1 : 0) + (anchor ? 1 : 0);
  const chips = (expandable ? 1 : 0) + extras;
  const chipsPhone = (expandable ? 1 : 0) + (folded ? 1 : extras);
  const [expanded, setExpanded] = useState(false);
  const [popupSlot, setPopupSlot] = useState<HTMLDivElement | null>(null);
  const [availableHeight, setAvailableHeight] = useState<number | null>(null);
  /** Size multiplier for text and drawn objects; 1 while inline. */
  const [scale, setScale] = useState(1);
  const homeRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const expandRef = useRef<HTMLButtonElement>(null);

  // While expanded, the host lives in the popup. The cleanup puts it back
  // home on close and on unmount — before React removes anything, so React
  // always finds the node where it rendered it.
  useIsomorphicLayoutEffect(() => {
    const host = hostRef.current;
    const home = homeRef.current;
    if (!expanded || !popupSlot || !host || !home) return;
    popupSlot.appendChild(host);
    return () => {
      home.appendChild(host);
    };
  }, [expanded, popupSlot]);

  // Larger text and objects in full view on a large screen. A layout effect,
  // so the first frame of the popup is already drawn at the right size.
  useIsomorphicLayoutEffect(() => {
    if (!expanded) {
      setScale(1);
      return;
    }
    const update = () => setScale(figureScale(window.innerWidth, window.innerHeight));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [expanded]);

  const view = useMemo<SceneView>(
    () => ({
      expanded,
      availableHeight: expanded ? availableHeight : null,
      scale: expanded ? scale : 1,
    }),
    [expanded, availableHeight, scale],
  );

  const close = () => {
    setExpanded(false);
    setAvailableHeight(null);
    expandRef.current?.focus();
  };

  return (
    // The hover link between figure and guide exists only where both show.
    <FigureLinkProvider enabled={expanded && hasGuide}>
    <figure
      id={figureId ? figureAnchor(figureId) : undefined}
      className={clsx(
        surface.card,
        "relative mx-auto my-10 scroll-mt-[calc(var(--nav-h)+1rem)] p-1.5 md:my-12 md:p-2",
        className,
      )}
    >
      {/* The caption row also reserves room for the buttons, so they never
          sit on top of the figure itself: 2rem a chip, 0.375rem between. */}
      {caption ? (
        <figcaption
          style={
            {
              "--chips": chipsPhone,
              "--chips-sm": chips,
            } as CSSProperties
          }
          className={clsx(
            "mb-1.5 flex min-h-8 items-center ps-2.5 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)] md:mb-2",
            chips > 0 &&
              "pe-[calc(var(--chips)*2.375rem+0.25rem)] sm:pe-[calc(var(--chips-sm)*2.375rem+0.25rem)]",
          )}
        >
          {/* Three lines at most; nothing is lost, the full view has it all. */}
          <span className="line-clamp-3">{shareTitle}</span>
        </figcaption>
      ) : (
        expandable && <div className="mb-1.5 h-8 md:mb-2" aria-hidden="true" />
      )}
      {chips > 0 && (
        <div className="absolute end-1.5 top-1.5 z-10 flex items-center gap-1.5 md:end-2 md:top-2">
          {folded && saveKey && anchor ? (
            <FigureMoreMenu saveKey={saveKey} anchor={anchor} title={shareTitle} className="sm:hidden" />
          ) : null}
          {anchor ? (
            <span className={clsx(folded && "hidden sm:contents")}>
              <ShareButton anchor={anchor} title={shareTitle} />
            </span>
          ) : null}
          {saveKey ? (
            <span className={clsx(folded && "hidden sm:contents")}>
              <SaveButton itemKey={saveKey} />
            </span>
          ) : null}
          {expandable && (
            <button
              ref={expandRef}
              type="button"
              onClick={() => setExpanded(true)}
              aria-label={t("expand")}
              title={t("expand")}
              className={clsx(ICON_CHIP, ICON_CHIP_SIZE, ICON_CHIP_OFF)}
            >
              <Maximize2 size={14} strokeWidth={1.6} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
      {/* The figure's well. Its fill is the scene background, so canvases
          that paint their own background sit in it without a seam. */}
      <Reveal className="relative overflow-hidden rounded-[calc(var(--radius-tile)-4px)] border border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)] bg-[var(--color-bg-1)]">
        <div className="overflow-x-auto [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]">
          <div ref={homeRef} className="mx-auto">
            {/* `m-auto` centres the host in the popup's flex slot; inline it
                is a plain full-width block. */}
            <div ref={hostRef} className="m-auto w-full max-w-7xl">
              <SceneViewContext.Provider value={view}>{children}</SceneViewContext.Provider>
            </div>
          </div>
        </div>
        {hud && (
          <div className="pointer-events-none absolute bottom-3 right-3 z-10">
            {hud}
          </div>
        )}
      </Reveal>
      {expanded && (
        <FigurePopup
          caption={caption}
          onClose={close}
          slotRef={setPopupSlot}
          onAvailableHeight={setAvailableHeight}
          guide={guide}
          scale={scale}
          saveKey={saveKey}
          anchor={anchor}
        />
      )}
    </figure>
    </FigureLinkProvider>
  );
}
