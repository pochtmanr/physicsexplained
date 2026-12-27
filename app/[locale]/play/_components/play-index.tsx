"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import clsx from "clsx";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { PAGE_SHELL } from "@/lib/layout";
import { localePath } from "@/lib/i18n-path";
import { chipClass, chipCountClass } from "@/components/layout/chip-bar";
import surface from "@/components/sections/surface.module.css";
import { ChevronDown } from "@/components/ui/icons";
import {
  FILTER_THRESHOLD,
  PLAYGROUND_SORTS,
  isPlaygroundSort,
  sortPlaygrounds,
  type PlaygroundSort,
} from "@/lib/content/playgrounds";
import { useRatings } from "@/lib/playgrounds/ratings-client";
import type { PlaygroundCardData } from "./playground-card-data";
import { Badge3D, PlayMark, PlaygroundPicture, RatingMark } from "./playground-bits";
import { PlaygroundPopup } from "./playground-popup";
import styles from "./playground.module.css";

const SORT_KEY = "px.playgrounds.sort";

/**
 * The index: three large cards, then every other playground as a small one.
 *
 * A card is a link to the description page. A plain click opens the same
 * description as a popup and puts that page's address in the address bar, so
 * it can be shared or refreshed; Back closes it. The popup follows the address
 * alone, so returning from a simulation started in it finds it open again.
 */
export function PlayIndex({ cards }: { cards: PlaygroundCardData[] }) {
  const t = useTranslations("play.ui");
  const locale = useLocale();
  const pathname = usePathname();
  const { ratings } = useRatings();
  const [sort, setSort] = useState<PlaygroundSort>("featured");
  const [branch, setBranch] = useState<string | null>(null);
  /** True from a close until the address has changed: a second Esc must not go back twice. */
  const closing = useRef(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SORT_KEY);
      if (isPlaygroundSort(stored)) setSort(stored);
    } catch {
      // No storage: the featured order.
    }
  }, []);

  const changeSort = (next: PlaygroundSort) => {
    setSort(next);
    try {
      localStorage.setItem(SORT_KEY, next);
    } catch {
      // Kept for this visit only.
    }
  };

  const hasAverages = cards.some((c) => ratings[c.slug]?.average != null);
  const activeSort = sort === "rating" && !hasAverages ? "featured" : sort;
  const featured = useMemo(
    () => cards.filter((c) => c.featured !== undefined).sort((a, b) => a.featured! - b.featured!),
    [cards],
  );
  const listed = useMemo(() => {
    const withRatings = cards.map((c) => ({ ...c, rating: ratings[c.slug]?.average ?? null }));
    if (!branch) return sortPlaygrounds(withRatings, activeSort, locale);
    // A chosen branch lists all of its playgrounds, the featured ones too.
    const own = withRatings.filter((c) => c.branch === branch);
    return activeSort === "featured" ? own : sortPlaygrounds(own, activeSort, locale);
  }, [cards, ratings, branch, activeSort, locale]);
  const everything = branch !== null || activeSort !== "featured";

  const openSlug = /^\/play\/([^/]+)\/?$/.exec(pathname ?? "")?.[1];
  const open = cards.find((c) => c.slug === openSlug) ?? null;

  const openCard = (event: MouseEvent, slug: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // `overlay`: RouteScrollManager leaves the page under the popup where it is.
    window.history.pushState({ overlay: true }, "", localePath(locale, `/play/${slug}`));
  };

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    // The entry under the popup is always this index: only a card opens it.
    window.history.back();
  };

  useEffect(() => {
    closing.current = false;
  }, [openSlug]);

  return (
    <>
      <section aria-label={t("featured")} className={`${PAGE_SHELL} mt-2 md:mt-4`}>
        <ul className={styles.carousel}>
          {featured.map((card) => (
            <li key={card.slug} className={styles.slide}>
              <article className={clsx(surface.card, styles.card, styles.large)}>
                <PlaygroundPicture card={card} priority sizes="(min-width: 1024px) 33vw, 85vw" />
                {card.is3D ? <Badge3D onPicture /> : null}
                <div className={styles.largeFoot}>
                  <div className="min-w-0">
                    <h2 className={styles.largeTitle}>
                      <CardLink card={card} onOpen={openCard} />
                    </h2>
                    <p className={styles.largeLine}>{card.line}</p>
                    <p className={clsx(styles.meta, "mt-2")}>
                      {card.branchLabel}
                      <RatingMark slug={card.slug} />
                    </p>
                  </div>
                  <PlayLink card={card} large />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="play-all" className={`${PAGE_SHELL} mt-2 md:mt-4`}>
        <div className={clsx(surface.shell, "p-2 md:p-4")}>
          <header className="flex flex-wrap items-center justify-between gap-3 px-3 pb-3 pt-2 md:px-4 md:pb-4">
            <h2 id="play-all" className="text-xl tracking-tight text-[var(--color-fg-0)] md:text-2xl">
              {everything ? t("all") : t("more")}
            </h2>
            <label className={styles.sort}>
              <span className="text-[var(--color-fg-3)]">{t("sortLabel")}</span>
              <select
                value={activeSort}
                onChange={(e) => changeSort(e.target.value as PlaygroundSort)}
                className={styles.select}
              >
                {PLAYGROUND_SORTS.filter((s) => s !== "rating" || hasAverages).map((s) => (
                  <option key={s} value={s}>
                    {t(`sorts.${s}`)}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} aria-hidden="true" className={styles.sortArrow} />
            </label>
          </header>
          {cards.length >= FILTER_THRESHOLD ? (
            <BranchFilter cards={cards} value={branch} onChange={setBranch} />
          ) : null}
          <div className={clsx(surface.tray, "p-2 md:p-3")}>
            {/* A new key for a new order: the cards fade in again, so the change is seen. */}
            <ul key={`${activeSort}-${branch}`} className={styles.grid}>
              {listed.map((card) => (
                <li key={card.slug}>
                  <article className={clsx(surface.card, styles.card, styles.small)}>
                    <div className={styles.thumb}>
                      <PlaygroundPicture card={card} sizes="112px" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className={styles.smallTitle}>
                        <CardLink card={card} onOpen={openCard} />
                        {card.is3D ? <Badge3D /> : null}
                      </h3>
                      <p className={styles.smallLine}>{card.line}</p>
                      <p className={styles.meta}>
                        {card.branchLabel}
                        <RatingMark slug={card.slug} />
                      </p>
                    </div>
                    <PlayLink card={card} />
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <PlaygroundPopup card={open} onClose={close} />
    </>
  );
}

/** The card's name; its hit area covers the whole card. */
function CardLink({
  card,
  onOpen,
}: {
  card: PlaygroundCardData;
  onOpen: (event: MouseEvent, slug: string) => void;
}) {
  return (
    <Link href={`/play/${card.slug}`} className={styles.cardLink} onClick={(e) => onOpen(e, card.slug)}>
      {card.title}
    </Link>
  );
}

/** Starts the simulation straight from a card, above the card's own link. */
function PlayLink({ card, large = false }: { card: PlaygroundCardData; large?: boolean }) {
  const t = useTranslations("play.ui");
  const label = t("launchNamed", { title: card.title });
  return (
    <Link
      href={`/play/${card.slug}/run`}
      prefetch={false}
      aria-label={label}
      title={label}
      className={clsx(styles.play, large && styles.playLarge)}
    >
      <PlayMark size={large ? 18 : 15} />
    </Link>
  );
}

function BranchFilter({
  cards,
  value,
  onChange,
}: {
  cards: PlaygroundCardData[];
  value: string | null;
  onChange: (branch: string | null) => void;
}) {
  const t = useTranslations("play.ui");
  const branches = [...new Map(cards.map((c) => [c.branch, c.branchLabel]))];
  const chips: [string | null, string, number][] = [
    [null, t("filterAll"), cards.length],
    ...branches.map(([id, label]): [string, string, number] => [id, label, cards.filter((c) => c.branch === id).length]),
  ];
  return (
    <div role="group" aria-label={t("filterLabel")} className="no-scrollbar flex gap-1.5 overflow-x-auto px-3 pb-3 md:px-4">
      {chips.map(([id, label, count]) => (
        <button key={id ?? "all"} type="button" aria-pressed={value === id} className={chipClass(value === id)} onClick={() => onChange(id)}>
          {label}
          <span className={chipCountClass(value === id)}>{count}</span>
        </button>
      ))}
    </div>
  );
}
