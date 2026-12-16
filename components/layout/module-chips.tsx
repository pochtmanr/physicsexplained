"use client";

import { useEffect, useMemo, useRef } from "react";
import { useTranslations } from "next-intl";
import { useActiveSection } from "@/lib/hooks/use-active-section";
import { CHIP_TEXT, ChipBar, chipClass, chipCountClass } from "@/components/layout/chip-bar";

interface ModuleChipsProps {
  modules: { slug: string; index: number; title: string }[];
  /**
   * Pixel offset from the viewport top when scrolling to a module. By default
   * it is measured: the full nav height, the bar's own top gap and height,
   * plus a little air.
   */
  scrollOffset?: number;
}

/** Breathing room between the bottom of the chip bar and a module's heading. */
const AIR_PX = 12;

export function ModuleChips({ modules, scrollOffset }: ModuleChipsProps) {
  const t = useTranslations("common.nav");
  const containerRef = useRef<HTMLDivElement>(null);
  // Resolves `--nav-h` to pixels. The nav hides on scroll down, but a jump can
  // go either way, so always clear the nav at its full height.
  const navProbeRef = useRef<HTMLSpanElement>(null);
  const slugs = useMemo(() => modules.map((m) => m.slug), [modules]);
  const { activeSlug, lock } = useActiveSection(slugs, "module-", {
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
    const bar = containerRef.current;
    const barH = bar?.offsetHeight ?? 48;
    const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    // ChipBar sits at `top: calc(var(--nav-offset) + 0.5rem)`.
    return navH + 0.5 * rootPx + barH + AIR_PX;
  }

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, slug: string) {
    const target = document.getElementById(`module-${slug}`);
    if (!target) return;
    e.preventDefault();
    const offset = scrollOffset ?? measuredOffset();
    const y = target.getBoundingClientRect().top + window.scrollY - offset;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lock(slug);
    history.replaceState(null, "", `#module-${slug}`);
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <ChipBar ref={containerRef} label={t("modules")}>
      <span
        ref={navProbeRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-0 h-[var(--nav-h)] w-0"
      />
      {modules.map((m) => {
        const isActive = m.slug === activeSlug;
        return (
          <a
            key={m.slug}
            href={`#module-${m.slug}`}
            data-slug={m.slug}
            onClick={(e) => handleClick(e, m.slug)}
            aria-current={isActive ? "true" : undefined}
            className={chipClass(isActive)}
            title={m.title}
          >
            <span className={chipCountClass(isActive)}>{String(m.index).padStart(2, "0")}</span>
            <span className={CHIP_TEXT}>{m.title}</span>
          </a>
        );
      })}
    </ChipBar>
  );
}
