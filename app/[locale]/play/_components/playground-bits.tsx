"use client";

import Image from "next/image";
import { useLinkStatus } from "next/link";
import clsx from "clsx";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight, Cube, Play, Star } from "@/components/ui/icons";
import { useRatings } from "@/lib/playgrounds/ratings-client";
import type { PlaygroundCardData } from "./playground-card-data";
import styles from "./playground.module.css";

/** "3D" with a cube: the scene has a camera to turn. Flat benches carry no mark. */
export function Badge3D({ onPicture = false }: { onPicture?: boolean }) {
  const t = useTranslations("play.ui");
  return (
    <span className={clsx(styles.badge, onPicture && styles.badgeOnPicture)}>
      <Cube size={13} aria-hidden="true" />
      {t("threeD")}
    </span>
  );
}

/** The playground's picture, filling its box. Decorative: the name is beside it. */
export function PlaygroundPicture({
  card,
  sizes,
  priority = false,
}: {
  card: Pick<PlaygroundCardData, "image" | "focus">;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <span aria-hidden="true" className={styles.picture}>
      <Image
        src={card.image}
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        style={card.focus ? { objectPosition: card.focus } : undefined}
      />
    </span>
  );
}

/** "★ 4.6" once there are enough ratings for an average; nothing before. */
export function RatingMark({ slug, withCount = false }: { slug: string; withCount?: boolean }) {
  const t = useTranslations("play.ui.rating");
  const format = new Intl.NumberFormat(useLocale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const { ratings } = useRatings();
  const rating = ratings[slug];
  if (!rating || rating.average === null) return null;
  const average = format.format(rating.average);
  return (
    <span className={styles.rating}>
      <span className="sr-only">{t("summary", { average, count: rating.count })}</span>
      <Star size={13} filled aria-hidden="true" />
      <span aria-hidden="true">
        {average}
        {withCount ? ` (${rating.count})` : ""}
      </span>
    </span>
  );
}

/** The play mark of a link into a simulation; it breathes while the page is on its way. */
export function PlayMark({ size }: { size: number }) {
  const { pending } = useLinkStatus();
  return <Play size={size} filled aria-hidden="true" className={clsx(pending && styles.pending)} />;
}

/** Starts the simulation. */
export function LaunchButton({ card, className }: { card: Pick<PlaygroundCardData, "slug" | "title">; className?: string }) {
  const t = useTranslations("play.ui");
  return (
    <Link
      href={`/play/${card.slug}/run`}
      aria-label={t("launchNamed", { title: card.title })}
      className={buttonVariants({ variant: "primary", size: "cta", className })}
    >
      <PlayMark size={16} />
      {t("launch")}
    </Link>
  );
}

/** The experiments to start from; each opens the simulation already set up. */
export function TryList({ tries, wide = false }: { tries: PlaygroundCardData["tries"]; wide?: boolean }) {
  return (
    <ul className={clsx("grid gap-2 sm:grid-cols-2", wide && "xl:grid-cols-4")}>
      {tries.map((item) => (
        <li key={item.id}>
          <Link href={item.href} prefetch={false} className={styles.tryCard}>
            <span className={styles.tryTitle}>
              {item.title}
              <span aria-hidden="true" className={styles.tryPlay}>
                <PlayMark size={11} />
              </span>
            </span>
            <span className={styles.tryText}>{item.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Articles to read next. */
export function TopicLinks({ links }: { links: PlaygroundCardData["topics"] }) {
  return (
    <ul className="grid gap-x-6 sm:grid-cols-2">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={styles.topicLink}>
            <span className="min-w-0">{link.title}</span>
            <ArrowRight size={14} aria-hidden="true" className="shrink-0 rtl:-scale-x-100" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function TermLinks({ links }: { links: PlaygroundCardData["terms"] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={styles.termLink}>
            {link.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
