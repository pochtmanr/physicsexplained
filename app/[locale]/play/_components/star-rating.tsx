"use client";

import { useState } from "react";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Star } from "@/components/ui/icons";
import { MIN_RATINGS } from "@/lib/content/playgrounds";
import { rate, useRatings } from "@/lib/playgrounds/ratings-client";
import styles from "./playground.module.css";

const STARS = [1, 2, 3, 4, 5] as const;

/**
 * Five stars to press. Pressing the reader's own number again takes the rating
 * back. Signed out, it goes to sign-in and the rating is finished on return.
 * Nothing until ratings have loaded.
 */
export function StarRating({ slug }: { slug: string }) {
  const t = useTranslations("play.ui.rating");
  const router = useRouter();
  const { status, ratings, mine } = useRatings();
  const [hovered, setHovered] = useState(0);
  const [failed, setFailed] = useState(false);

  if (status !== "ready") return null;
  const own = mine[slug] ?? 0;
  const shown = hovered || own;

  const press = async (stars: number | null) => {
    setFailed(false);
    const result = await rate(slug, stars);
    if (result === "error") setFailed(true);
    if (result === "signed-out") router.push(`/sign-in?next=${encodeURIComponent(`/play/${slug}`)}`);
  };

  const note = failed
    ? t("error")
    : own
      ? t("yours", { stars: own })
      : ratings[slug]?.average == null
        ? t("few", { min: MIN_RATINGS })
        : null;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <div role="group" aria-label={t("title")} className={styles.stars} onPointerLeave={() => setHovered(0)}>
        {STARS.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={own === n}
            aria-label={own === n ? t("remove") : t("star", { stars: n })}
            title={own === n ? t("remove") : t("star", { stars: n })}
            className={clsx(styles.star, n <= shown && styles.starOn)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(n)}
            onClick={() => press(own === n ? null : n)}
          >
            <Star size={22} filled={n <= shown} aria-hidden="true" />
          </button>
        ))}
      </div>
      <p role="status" className={clsx("text-sm", failed ? "text-[var(--color-magenta)]" : "text-[var(--color-fg-3)]")}>
        {note}
      </p>
    </div>
  );
}
