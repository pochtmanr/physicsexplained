"use client";

import { useEffect, useMemo, useRef } from "react";
import { useActiveSection } from "@/lib/hooks/use-active-section";
import { CHIP_TEXT, ChipBar, chipClass, chipCountClass } from "@/components/layout/chip-bar";

interface CenturyBarProps {
  centuries: { slug: string; label: string; count: number }[];
  /** Accessible name of the bar. */
  label: string;
  /**
   * Pixel offset from the viewport top when scrolling to a century. By default
   * it is measured: the full nav height, the bar's own top gap and height,
   * plus a little air.
   */
  scrollOffset?: number;
}

/** Breathing room between the bottom of the chip bar and a century's heading. */
const AIR_PX = 12;

/** The physicists page's sticky century chips, with scroll-spy. */
export function CenturyBar({ centuries, label, scrollOffset }: CenturyBarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Resolves `--nav-h` to pixels. A jump can go either way, so always clear
  // the nav at its full height.
  const navProbeRef = useRef<HTMLSpanElement>(null);
  const slugs = useMemo(() => centuries.map((c) => c.slug), [centuries]);
  const { activeSlug, lock } = useActiveSection(slugs, "century-", {
    activationOffset: 160,
  });

  // Keep the active chip in view as the user scrolls.
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !activeSlug) return;
    const chip = container.querySelector<HTMLAnchorElement>(`[data-slug="${activeSlug}"]`);
    if (!chip) return;
    const cRect = container.getBoundingClientRect();
    const bRect = chip.getBoundingClientRect();
    if (bRect.left < cRect.left || bRect.right > cRect.right) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      chip.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeSlug]);

  function measuredOffset(): number {
    const navH = navProbeRef.current?.offsetHeight ?? 64;
    const barH = containerRef.current?.offsetHeight ?? 48;
    const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    // ChipBar sits at `top: calc(var(--nav-offset) + 0.5rem)`.
    return navH + 0.5 * rootPx + barH + AIR_PX;
  }

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, slug: string) {
    const target = document.getElementById(`century-${slug}`);
    if (!target) return;
    e.preventDefault();
    const offset = scrollOffset ?? measuredOffset();
    const y = target.getBoundingClientRect().top + window.scrollY - offset;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lock(slug);
    history.replaceState(null, "", `#century-${slug}`);
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <ChipBar ref={containerRef} label={label}>
      <span
        ref={navProbeRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-0 h-[var(--nav-h)] w-0"
      />
      {centuries.map((c) => {
        const isActive = c.slug === activeSlug;
        return (
          <a
            key={c.slug}
            href={`#century-${c.slug}`}
            data-slug={c.slug}
            onClick={(e) => handleClick(e, c.slug)}
            aria-current={isActive ? "true" : undefined}
            className={chipClass(isActive)}
          >
            <span className={CHIP_TEXT}>{c.label}</span>
            <span className={chipCountClass(isActive)}>{c.count}</span>
          </a>
        );
      })}
    </ChipBar>
  );
}
