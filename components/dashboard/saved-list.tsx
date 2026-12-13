"use client";

import { useEffect, useMemo, useState } from "react";
import { clsx } from "clsx";
import {
  Atom,
  Bookmark,
  BookOpenText,
  ChartSpline,
  Dumbbell,
  Search,
  Sigma,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { chipClass, chipCountClass } from "@/components/layout/chip-bar";
import { DifficultyChip } from "@/components/problems/difficulty-chip";
import { buttonVariants } from "@/components/ui/button";
import surface from "@/components/sections/surface.module.css";
import { primeSaved, toggleSaved } from "@/lib/saved/client-store";
import { SAVED_KINDS, type SavedKind } from "@/lib/saved/keys";
import type { SavedCard } from "@/lib/saved/resolve";
import { EmptyState } from "./dash-page";

export const KIND_ICON: Record<SavedKind, LucideIcon> = {
  topic: BookOpenText,
  dictionary: Atom,
  figure: ChartSpline,
  equation: Sigma,
  physicist: UserRound,
  problem: Dumbbell,
};

/** One saved item: what it is, its title, a line of context, and the way to drop it. */
export function SavedTile({
  card,
  onRemove,
}: {
  card: SavedCard;
  /** Left out: the tile has no remove button (dashboard preview). */
  onRemove?: () => void;
}) {
  const t = useTranslations("dashboard.saved");
  const tDifficulty = useTranslations("common.problems.difficulty");
  const format = useFormatter();
  const Icon = KIND_ICON[card.kind];

  return (
    <article
      className={clsx(
        surface.card,
        "group relative flex h-full min-h-32 flex-col gap-2.5 p-3 focus-within:border-[var(--color-cyan)] hover:border-[var(--color-cyan)] md:p-4",
      )}
    >
      <div className="flex min-h-8 items-center gap-2 pe-9">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-cyan-dim)]">
          <Icon size={13} strokeWidth={1.6} aria-hidden="true" />
          {t(`kind.${card.kind}`)}
        </span>
        {card.difficulty ? (
          <DifficultyChip difficulty={card.difficulty} label={tDifficulty(card.difficulty)} />
        ) : card.context ? (
          <span className="min-w-0 truncate font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-3)]">
            {card.context}
          </span>
        ) : null}
      </div>
      <div className="flex items-start gap-3">
        {card.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={card.image}
            alt=""
            width={44}
            height={44}
            loading="lazy"
            className="size-11 shrink-0 rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] object-cover"
          />
        ) : null}
        <div className="min-w-0">
          <h3 className="text-base leading-snug text-[var(--color-fg-0)] transition-colors group-hover:text-[var(--color-cyan)]">
            {/* The link covers the whole tile; the remove button sits above it. */}
            <Link
              href={card.href}
              className="nav-link outline-none after:absolute after:inset-0 after:rounded-[var(--radius-tile)] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-[var(--color-cyan)]/50"
            >
              {card.title}
            </Link>
          </h3>
          {card.subtitle ? (
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[var(--color-fg-2)]">
              {card.subtitle}
            </p>
          ) : null}
        </div>
      </div>
      <div className="mt-auto font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-3)]">
        {t("savedOn", { date: format.dateTime(new Date(card.createdAt), { dateStyle: "medium" }) })}
      </div>
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={t("remove", { title: card.title })}
          title={t("removeShort")}
          className="absolute end-2.5 top-2.5 z-10 inline-flex size-8 items-center justify-center rounded-full border border-[var(--color-cyan)] bg-[color-mix(in_srgb,var(--color-cyan)_14%,var(--color-surface-2))] text-[var(--color-cyan)] outline-none transition-colors hover:border-[var(--color-magenta)] hover:bg-[color-mix(in_srgb,var(--color-magenta)_12%,var(--color-surface-2))] hover:text-[var(--color-magenta)] focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50 md:end-3 md:top-3"
        >
          <Bookmark size={14} strokeWidth={1.6} fill="currentColor" aria-hidden="true" />
        </button>
      ) : null}
    </article>
  );
}

type Filter = "all" | SavedKind;

/**
 * The Saved page: everything the reader bookmarked, filtered by kind and by
 * a search box. Removing leaves an "undo" row in place until they move on.
 */
export function SavedList({ cards }: { cards: readonly SavedCard[] }) {
  const t = useTranslations("dashboard.saved");
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [removed, setRemoved] = useState<ReadonlySet<string>>(new Set());
  const [failed, setFailed] = useState<string | null>(null);

  // The server already read the list: every bookmark on the page agrees with it.
  useEffect(() => primeSaved(cards.map((c) => c.key)), [cards]);

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["all", 0]]);
    for (const c of cards) {
      if (removed.has(c.key)) continue;
      map.set("all", (map.get("all") ?? 0) + 1);
      map.set(c.kind, (map.get(c.kind) ?? 0) + 1);
    }
    return map;
  }, [cards, removed]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter(
      (c) =>
        (filter === "all" || c.kind === filter) &&
        (!q || `${c.title} ${c.subtitle ?? ""} ${c.context ?? ""}`.toLowerCase().includes(q)),
    );
  }, [cards, filter, query]);

  const setSaved = async (key: string, saved: boolean) => {
    setFailed(null);
    setRemoved((prev) => {
      const next = new Set(prev);
      if (saved) next.delete(key);
      else next.add(key);
      return next;
    });
    const result = await toggleSaved(key);
    if (result === "error" || result === "signed-out") {
      // Put the tile back the way it was.
      setRemoved((prev) => {
        const next = new Set(prev);
        if (saved) next.add(key);
        else next.delete(key);
        return next;
      });
      setFailed(key);
    }
  };

  if (cards.length === 0) {
    return (
      <EmptyState
        icon={<Bookmark size={18} strokeWidth={1.6} />}
        title={t("empty.title")}
        text={t("empty.text")}
        action={
          <>
            <Link href="/#branches" className={buttonVariants({ variant: "primary", className: "nav-link" })}>
              {t("empty.browse")}
            </Link>
            <Link href="/dictionary" className={buttonVariants({ variant: "ghost", className: "nav-link" })}>
              {t("empty.dictionary")}
            </Link>
          </>
        }
      />
    );
  }

  const kinds = SAVED_KINDS.filter((k) => cards.some((c) => c.kind === k));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 pb-2 md:pb-3">
        <div
          role="group"
          aria-label={t("filterLabel")}
          className="-mx-1 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-1 py-1 [scrollbar-width:none]"
        >
          {(["all", ...kinds] as Filter[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={filter === k}
              onClick={() => setFilter(k)}
              className={chipClass(filter === k)}
            >
              {k === "all" ? t("all") : t(`kindPlural.${k}`)}
              <span className={chipCountClass(filter === k)}>{counts.get(k) ?? 0}</span>
            </button>
          ))}
        </div>
        <label className="relative w-full sm:w-64">
          <span className="sr-only">{t("search")}</span>
          <Search
            size={14}
            strokeWidth={1.6}
            aria-hidden="true"
            className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-[var(--color-fg-3)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search")}
            className="h-9 w-full rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)] ps-9 pe-3 text-sm text-[var(--color-fg-0)] outline-none placeholder:text-[var(--color-fg-3)] focus-visible:border-[var(--color-cyan)]"
          />
        </label>
      </div>

      {failed ? (
        <p role="alert" className="px-2 pb-2 text-sm text-[var(--color-magenta)]">
          {t("removeFailed")}
        </p>
      ) : null}

      {shown.length === 0 ? (
        <p className="px-2 py-10 text-center text-sm text-[var(--color-fg-2)]">{t("noMatch")}</p>
      ) : (
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {shown.map((card) => (
            <li key={card.key}>
              {removed.has(card.key) ? (
                <div className="flex h-full min-h-32 flex-col items-center justify-center gap-3 rounded-[var(--radius-tile)] border border-dashed border-[var(--color-fg-4)] p-4 text-center">
                  <p className="line-clamp-2 text-sm text-[var(--color-fg-2)]">
                    {t("removed", { title: card.title })}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSaved(card.key, true)}
                    className={buttonVariants({ variant: "secondary" })}
                  >
                    {t("undo")}
                  </button>
                </div>
              ) : (
                <SavedTile card={card} onRemove={() => setSaved(card.key, false)} />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
