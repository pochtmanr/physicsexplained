"use client";

import { useEffect, useMemo, useState } from "react";
import { clsx } from "clsx";
import { ArrowRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { chipClass, chipCountClass } from "@/components/layout/chip-bar";
import { DifficultyChip } from "@/components/problems/difficulty-chip";
import { SaveButton } from "@/components/saved/save-button";
import surface from "@/components/sections/surface.module.css";
import { hasSessionCookie } from "@/lib/auth/session-cookie";
import { DIFFICULTY_ORDER } from "@/lib/content/difficulty";
import type { ProblemDifficulty } from "@/lib/content/types";
import { makeKey } from "@/lib/saved/keys";
import type { TrainGroup } from "@/lib/train/catalogue";

export interface TrainListProps {
  groups: readonly TrainGroup[];
  /**
   * Ids the reader has solved, when the server already knows (dashboard).
   * Left out on the public page: a signed-in reader's marks then load in the
   * browser, and the page itself stays static.
   */
  solved?: readonly string[];
}

type Filter = "all" | ProblemDifficulty;

/**
 * All practice problems, grouped by topic, with a difficulty filter, the
 * reader's solved marks and a bookmark on each.
 */
export function TrainList({ groups, solved: solvedProp }: TrainListProps) {
  const t = useTranslations("dashboard.train");
  const tDifficulty = useTranslations("common.problems.difficulty");
  const [filter, setFilter] = useState<Filter>("all");
  const [hideSolved, setHideSolved] = useState(false);
  const [fetched, setFetched] = useState<readonly string[] | null>(null);

  useEffect(() => {
    if (solvedProp || !hasSessionCookie()) return;
    let cancelled = false;
    fetch("/api/train/progress", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { solved?: string[] } | null) => {
        if (!cancelled && body?.solved) setFetched(body.solved);
      })
      .catch(() => {
        /* marks are an extra; the list works without them */
      });
    return () => {
      cancelled = true;
    };
  }, [solvedProp]);

  const known = solvedProp ?? fetched;
  const solved = useMemo(() => new Set(known ?? []), [known]);
  const all = useMemo(() => groups.flatMap((g) => g.problems), [groups]);
  const total = all.length;
  const done = all.filter((p) => solved.has(p.id)).length;

  const visible = groups
    .map((g) => ({
      ...g,
      problems: g.problems.filter(
        (p) => (filter === "all" || p.difficulty === filter) && !(hideSolved && solved.has(p.id)),
      ),
    }))
    .filter((g) => g.problems.length > 0);

  return (
    <div className="flex flex-col gap-2 md:gap-3">
      <div className={clsx(surface.tray, "flex flex-wrap items-center gap-x-4 gap-y-2 p-2 md:p-3")}>
        <div
          role="group"
          aria-label={t("filterLabel")}
          className="-mx-1 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-1 py-1 [scrollbar-width:none]"
        >
          {(["all", ...DIFFICULTY_ORDER] as Filter[]).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={filter === d}
              onClick={() => setFilter(d)}
              className={chipClass(filter === d)}
            >
              {d === "all" ? t("all") : tDifficulty(d)}
              <span className={chipCountClass(filter === d)}>
                {d === "all" ? total : all.filter((p) => p.difficulty === d).length}
              </span>
            </button>
          ))}
        </div>
        {known ? (
          <div className="flex items-center gap-3 ps-1">
            <div className="flex items-center gap-2">
              <div
                role="meter"
                aria-label={t("progress", { done, total })}
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={done}
                className="h-1.5 w-24 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--color-mint)]"
                  style={{ width: `${total ? (done / total) * 100 : 0}%` }}
                />
              </div>
              <span className="font-mono text-[11px] tabular-nums tracking-wider text-[var(--color-fg-1)]">
                {t("progress", { done, total })}
              </span>
            </div>
            <button
              type="button"
              aria-pressed={hideSolved}
              onClick={() => setHideSolved((v) => !v)}
              className={chipClass(hideSolved)}
            >
              {t("hideSolved")}
            </button>
          </div>
        ) : null}
      </div>

      {visible.length === 0 ? (
        <p className="px-2 py-10 text-center text-sm text-[var(--color-fg-2)]">{t("noMatch")}</p>
      ) : (
        visible.map((group) => {
          const groupDone = group.problems.filter((p) => solved.has(p.id)).length;
          return (
            <section key={group.topicSlug} className={clsx(surface.tray, "p-2 md:p-3")}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-2 pb-2.5 pt-1">
                <h3 className="text-base text-[var(--color-fg-0)] md:text-lg">
                  <Link
                    href={`/${group.branchSlug}/${group.topicSlug}`}
                    className="nav-link rounded outline-none transition-colors hover:text-[var(--color-cyan)] focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
                  >
                    {group.topicTitle}
                  </Link>
                </h3>
                {known ? (
                  <span className="font-mono text-[11px] tabular-nums tracking-wider text-[var(--color-fg-3)]">
                    {t("progress", { done: groupDone, total: group.problems.length })}
                  </span>
                ) : null}
              </div>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
                {group.problems.map((p) => {
                  const isSolved = solved.has(p.id);
                  return (
                    <li key={p.id}>
                      <article
                        className={clsx(
                          surface.card,
                          "group relative flex h-full min-h-28 flex-col gap-3 p-3 focus-within:border-[var(--color-cyan)] hover:border-[var(--color-cyan)] md:p-4",
                        )}
                      >
                        <div className="flex min-h-8 items-center gap-2 pe-10">
                          <DifficultyChip difficulty={p.difficulty} label={tDifficulty(p.difficulty)} />
                          {isSolved ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-mint)]">
                              <Check size={13} strokeWidth={2.2} aria-hidden="true" />
                              {t("solved")}
                            </span>
                          ) : null}
                        </div>
                        <div className="flex items-end justify-between gap-3">
                          <h4 className="text-sm leading-snug text-[var(--color-fg-0)] transition-colors group-hover:text-[var(--color-cyan)] md:text-base">
                            <Link
                              href={p.href}
                              className="nav-link outline-none after:absolute after:inset-0 after:rounded-[var(--radius-tile)] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-[var(--color-cyan)]/50"
                            >
                              {p.title}
                            </Link>
                          </h4>
                          <ArrowRight
                            size={14}
                            strokeWidth={1.6}
                            aria-hidden="true"
                            className="mb-0.5 shrink-0 text-[var(--color-fg-3)] transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-[var(--color-cyan)] motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                          />
                        </div>
                        <SaveButton
                          itemKey={makeKey("problem", p.id)}
                          className="!absolute end-2.5 top-2.5 z-10 md:end-3 md:top-3"
                        />
                      </article>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}
