"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Dialog } from "@/components/ui/dialog";
import { ShareButton } from "@/components/saved/share-button";
import { localePath } from "@/lib/i18n-path";
import type { PlaygroundCardData } from "./playground-card-data";
import { Badge3D, LaunchButton, PlaygroundPicture, RatingMark, TermLinks, TopicLinks, TryList } from "./playground-bits";
import { StarRating } from "./star-rating";
import styles from "./playground.module.css";

/** The description of a playground over the index: a card, or a sheet on a phone. */
export function PlaygroundPopup({ card, onClose }: { card: PlaygroundCardData | null; onClose: () => void }) {
  const t = useTranslations("play.ui");
  const locale = useLocale();
  // The one shown last stays while the popup closes.
  const [last, setLast] = useState(card);
  if (card && card !== last) setLast(card);
  const shown = card ?? last;

  // The address changes without a page load, so the tab's title has to follow.
  const title = card?.title;
  useEffect(() => {
    if (!title) return;
    const before = document.title;
    document.title = before.replace(/^[^—]+/, `${title} `);
    return () => {
      // Closed, not left for another page: the simulation has set its own title.
      if (window.location.pathname === localePath(locale, "/play")) document.title = before;
    };
  }, [title, locale]);

  if (!shown) return null;

  return (
    <Dialog
      open={card !== null}
      onClose={onClose}
      animateOut
      variant="sheet"
      size="lg"
      closeLabel={t("close")}
      title={
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {shown.title}
          {shown.is3D ? <Badge3D /> : null}
        </span>
      }
      description={
        <span className={styles.meta}>
          {shown.branchLabel}
          <RatingMark slug={shown.slug} withCount />
        </span>
      }
      media={
        <div className={styles.popupPicture}>
          <PlaygroundPicture card={shown} sizes="(min-width: 768px) 832px, 100vw" priority />
        </div>
      }
      footer={
        <>
          {/* A plain link: the full page, not this popup again. */}
          <a href={localePath(locale, `/play/${shown.slug}`)} className={styles.fullPage}>
            {t("fullPage")}
          </a>
          <ShareButton title={shown.title} className="!size-10 self-center" />
          <LaunchButton card={shown} />
        </>
      }
    >
      <p className="text-base leading-relaxed text-[var(--color-fg-1)]">{shown.summary}</p>
      <div className="mt-4">
        <StarRating slug={shown.slug} />
      </div>
      <h3 className={styles.popupHeading}>{t("tryTitle")}</h3>
      <TryList tries={shown.tries} />
      <h3 className={styles.popupHeading}>{t("topicsTitle")}</h3>
      <TopicLinks links={shown.topics} />
      <h3 className={styles.popupHeading}>{t("termsTitle")}</h3>
      <TermLinks links={shown.terms} />
    </Dialog>
  );
}
