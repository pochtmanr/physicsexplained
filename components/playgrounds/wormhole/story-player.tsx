"use client";
import type { RefObject } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, EyeOff, Pause, Play, SlidersHorizontal } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { CHAPTERS } from "./story";
import styles from "./wormhole.module.css";

/** Bottom card of the story: what is being told, where it is, and the way out. */
export function StoryPlayer({
  chapter,
  caption,
  playing,
  finished,
  scrubRef,
  onChapter,
  onToggle,
  onScrub,
  onExplore,
  onClean,
}: {
  chapter: number;
  /** From 0; −1 before the first. */
  caption: number;
  playing: boolean;
  finished: boolean;
  /** Written every frame by the playground. */
  scrubRef: RefObject<HTMLInputElement | null>;
  onChapter: (chapter: number) => void;
  onToggle: () => void;
  onScrub: (seconds: number) => void;
  onExplore: () => void;
  onClean: () => void;
}) {
  const t = useTranslations("play.wormhole");
  const tControls = useTranslations("play.controls");
  const last = chapter === CHAPTERS.length;
  return (
    <section className={styles.player} aria-label={t("story.label")}>
      <div className={styles.playerCard}>
        <div className={styles.chapters}>
          {CHAPTERS.map((_, i) => (
            <button
              key={i}
              type="button"
              className={styles.chapter}
              data-state={i + 1 < chapter ? "done" : i + 1 === chapter ? "now" : undefined}
              aria-current={i + 1 === chapter ? "step" : undefined}
              aria-label={`${i + 1}. ${t(`story.chapters.${i + 1}.title`)}`}
              title={t(`story.chapters.${i + 1}.title`)}
              onClick={() => onChapter(i + 1)}
            />
          ))}
        </div>
        <p className={styles.chapterTitle}>
          <span className={styles.chapterNumber} dir="ltr">{chapter}</span>
          {t(`story.chapters.${chapter}.title`)}
        </p>
        <p className={styles.captionText} aria-live="polite">
          {t(`story.chapters.${chapter}.captions.${Math.min(CHAPTERS[chapter - 1].captions.length, Math.max(0, caption) + 1)}`)}
        </p>
        <input
          ref={scrubRef}
          type="range"
          dir="ltr"
          className="scene-range w-full"
          aria-label={t("story.scrub")}
          min={0}
          max={CHAPTERS[chapter - 1].seconds}
          step={0.05}
          defaultValue={0}
          onInput={(e) => onScrub(Number(e.currentTarget.value))}
        />
        <div className={styles.playerRow}>
          <Button variant="ghost" size="icon" disabled={chapter === 1} onClick={() => onChapter(chapter - 1)} aria-label={t("story.previous")}>
            <ArrowLeft size={15} aria-hidden="true" className="rtl:-scale-x-100" />
          </Button>
          <Button variant="primary" size="icon" onClick={onToggle} aria-label={playing ? tControls("pause") : tControls("play")}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" className="ms-0.5" />}
          </Button>
          <Button variant="ghost" size="icon" disabled={last} onClick={() => onChapter(chapter + 1)} aria-label={t("story.next")}>
            <ArrowRight size={15} aria-hidden="true" className="rtl:-scale-x-100" />
          </Button>
          <span className="flex-1" />
          <Button variant="ghost" size="icon" onClick={onClean} aria-label={t("hideControls")} title={t("hideControls")}>
            <EyeOff size={15} aria-hidden="true" />
          </Button>
          <Button variant={finished ? "primary" : "ghost"} size="sm" onClick={onExplore}>
            <SlidersHorizontal size={14} aria-hidden="true" />
            {t("story.explore")}
          </Button>
        </div>
      </div>
    </section>
  );
}
