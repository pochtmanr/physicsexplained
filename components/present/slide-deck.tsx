"use client";

import clsx from "clsx";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Maximize2, X } from "@/components/ui/icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Link } from "@/i18n/navigation";
import { isRtlLocale } from "@/i18n/config";
import type { SlideKind } from "@/lib/present/slides";
import { slideFromHash, stepForKey } from "@/lib/present/deck-keys";
import styles from "./deck.module.css";

export interface DeckSlide {
  kind: SlideKind;
  title: string;
  eyebrow?: string;
  subtitle?: string;
  /** The slide's content, rendered on the server. */
  body: ReactNode;
}

export interface SlideDeckProps {
  title: string;
  /** The article's path, without the locale. */
  articleHref: string;
  /** The article's address, as shown on the last slide. */
  articleUrl: string;
  /** A note for the title slide, e.g. that the text is not translated yet. */
  notice?: string;
  slides: readonly DeckSlide[];
}

/** A swipe has to travel this far, and mostly sideways. */
const SWIPE_MIN = 60;

/**
 * Class mode: an article as slides, one at a time, so only the figure being
 * shown is running. Arrow keys, Space and Page Up / Page Down (what a
 * classroom clicker sends) move between slides; F toggles full screen. The
 * slide number is kept in the address, so a reload or a shared link lands on
 * the same slide.
 */
export function SlideDeck({ title, articleHref, articleUrl, notice, slides }: SlideDeckProps) {
  const t = useTranslations("common.export.deck");
  const rtl = isRtlLocale(useLocale());
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback(
    (to: number) => setIndex(Math.max(0, Math.min(total - 1, to))),
    [total],
  );

  // Start on the slide the address names.
  useEffect(() => {
    const read = () => {
      const at = slideFromHash(window.location.hash, total);
      if (at !== null) setIndex(at);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [total]);

  // Keep the address in step, and show each slide from its top.
  useEffect(() => {
    const hash = `#${index + 1}`;
    if (window.location.hash !== hash) window.history.replaceState(null, "", hash);
    stageRef.current?.scrollTo({ top: 0 });
  }, [index]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void rootRef.current?.requestFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement !== null);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      // A figure opened to full view has the keyboard until it is closed.
      if (document.querySelector('[role="dialog"]')) return;
      const target = e.target instanceof HTMLElement ? e.target : null;
      const step = stepForKey(e.key, {
        rtl,
        // Sliders, fields and menus use the arrows themselves.
        inControl: !!target?.closest('input, select, textarea, [contenteditable="true"], [role="menu"], [role="slider"]'),
        onButton: !!target?.closest("button, a, summary"),
      });
      if (step === null) return;
      e.preventDefault();
      if (step === "fullscreen") toggleFullscreen();
      else if (step === "first") go(0);
      else if (step === "last") go(total - 1);
      else setIndex((i) => Math.max(0, Math.min(total - 1, i + step)));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, rtl, toggleFullscreen, total]);

  const slide = slides[index];
  if (!slide) return null;

  const centred = slide.kind !== "content" && slide.kind !== "equation" && slide.kind !== "figure" && slide.kind !== "answer";
  const Back = rtl ? ArrowRight : ArrowLeft;
  const Forward = rtl ? ArrowLeft : ArrowRight;

  return (
    <div
      ref={rootRef}
      className={styles.deck}
      role="region"
      aria-roledescription="slide deck"
      aria-label={t("label", { title })}
      onTouchStart={(e) => {
        // A drag that starts on a figure belongs to the figure.
        const onFigure = (e.target as HTMLElement).closest("canvas, svg, input, .jxgbox");
        touch.current = onFigure ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const start = touch.current;
        touch.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        // Pulling the slide towards the start of the line brings the next one.
        const forward = rtl ? dx > 0 : dx < 0;
        go(index + (forward ? 1 : -1));
      }}
    >
      <div
        ref={stageRef}
        className={styles.stage}
        tabIndex={-1}
        role="group"
        aria-roledescription="slide"
        aria-label={t("slide", { current: index + 1, total, title: slide.title })}
      >
        {/* Keyed: a slide's figure starts afresh, and stops when it is left. */}
        <div key={index} className={clsx(styles.slide, centred && styles.centred)}>
          {slide.kind === "title" ? (
            <>
              <h1 className={styles.display}>{slide.title}</h1>
              {slide.subtitle ? <p className={styles.lede}>{slide.subtitle}</p> : null}
              {notice ? <p className={styles.hint}>{notice}</p> : null}
            </>
          ) : slide.kind === "section" ? (
            <>
              <div className={styles.eyebrow}>§&#8239;{slide.eyebrow}</div>
              <h2 className={styles.display}>{slide.title}</h2>
            </>
          ) : slide.kind === "question" ? (
            <>
              <div className={styles.eyebrow}>{t("question")}</div>
              <h2 className={styles.heading}>{slide.title}</h2>
              <p className={styles.hint}>{t("answerNext")}</p>
            </>
          ) : slide.kind === "end" ? (
            <>
              <div className={styles.eyebrow}>{t("end")}</div>
              <h2 className={styles.heading}>{slide.title}</h2>
              <p className={styles.lede}>
                <bdi dir="ltr">{articleUrl.replace(/^https?:\/\//, "")}</bdi>
              </p>
            </>
          ) : (
            <>
              {slide.kind === "answer" ? (
                <div className={styles.eyebrow}>{t("answer")}</div>
              ) : slide.eyebrow ? (
                <div className={styles.eyebrow}>{slide.eyebrow}</div>
              ) : null}
              <h2 className={styles.heading}>{slide.title}</h2>
              <div className={clsx(styles.body, "prose prose-invert max-w-none text-[var(--color-fg-0)]")}>
                {slide.body}
              </div>
            </>
          )}
        </div>
      </div>

      <div className={styles.progress} aria-hidden="true">
        <span style={{ width: `${((index + 1) / total) * 100}%` }} />
      </div>
      <div className={styles.bar}>
        <Button
          variant="icon"
          size="icon"
          className="!rounded-full"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label={t("previous")}
          title={t("previous")}
        >
          <Back size={14} aria-hidden="true" />
        </Button>
        <span className={styles.counter} aria-hidden="true">
          {t("counter", { current: index + 1, total })}
        </span>
        <Button
          variant="icon"
          size="icon"
          className="!rounded-full"
          onClick={() => go(index + 1)}
          disabled={index === total - 1}
          aria-label={t("next")}
          title={t("next")}
        >
          <Forward size={14} aria-hidden="true" />
        </Button>
        <span className={styles.title}>{title}</span>
        <ThemeToggle />
        <Button
          variant="icon"
          size="icon"
          className="!rounded-full"
          onClick={toggleFullscreen}
          aria-pressed={fullscreen}
          aria-label={fullscreen ? t("exitFullscreen") : t("fullscreen")}
          title={fullscreen ? t("exitFullscreen") : t("fullscreen")}
        >
          <Maximize2 size={14} aria-hidden="true" />
        </Button>
        <Link
          href={articleHref}
          className={buttonVariants({ variant: "icon", size: "icon", className: "!rounded-full" })}
          aria-label={t("close")}
          title={t("close")}
        >
          <X size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
