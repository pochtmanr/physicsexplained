"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { clsx } from "clsx";
import { ArrowRight, BookOpen, Check, CheckCircle2, Circle, CircleHalf, LayoutDashboard, X, type AppIcon } from "@/components/ui/icons";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { chipClass, chipCountClass, chipIconClass } from "@/components/layout/chip-bar";
import { DifficultyChip, DifficultyIcon } from "@/components/problems/difficulty-chip";
import { SaveButton } from "@/components/saved/save-button";
import surface from "@/components/sections/surface.module.css";
import { Button, buttonVariants } from "@/components/ui/button";
import { SearchField } from "@/components/ui/search-field";
import { hasSessionCookie } from "@/lib/auth/session-cookie";
import { DIFFICULTY_COLOR, DIFFICULTY_ORDER } from "@/lib/content/difficulty";
import type { ProblemDifficulty } from "@/lib/content/types";
import { makeKey } from "@/lib/saved/keys";
import type { TrainGroup, TrainProblem } from "@/lib/train/catalogue";
import { readLocalProgress, type LocalProgress } from "@/lib/train/local-progress";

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
type Status = "todo" | "progress" | "solved";
type StatusFilter = "all" | Status;

const STATUS_FILTERS: readonly StatusFilter[] = ["all", "todo", "progress", "solved"];

/** Icon and colour of each progress chip. */
const STATUS_LOOK: Record<Status, { icon: AppIcon; color: string }> = {
  todo: { icon: Circle, color: "var(--color-fg-2)" },
  progress: { icon: CircleHalf, color: "var(--color-cyan)" },
  solved: { icon: CheckCircle2, color: "var(--color-mint)" },
};

/** The difficulty colour as `--chip`, for the chip, the card's edge and its dots. */
const chipVar = (d: ProblemDifficulty) => ({ "--chip": `var(${DIFFICULTY_COLOR[d]})` }) as CSSProperties;

const METER_TRACK = "overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]";

/**
 * All practice problems, grouped by topic: a "next up" card, search,
 * difficulty and progress filters, and a card per problem with its steps,
 * the reader's progress and a bookmark. Progress comes from the account
 * where there is one, and from this browser's saved steps either way.
 */
export function TrainList({ groups, solved: solvedProp }: TrainListProps) {
  const t = useTranslations("dashboard.train");
  const tDifficulty = useTranslations("common.problems.difficulty");
  const tSearch = useTranslations("common.search");
  const [filter, setFilter] = useState<Filter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [fetched, setFetched] = useState<readonly string[] | null>(null);
  const [local, setLocal] = useState<Record<string, LocalProgress>>({});

  const all = useMemo(() => groups.flatMap((g) => g.problems), [groups]);

  useEffect(() => {
    setLocal(readLocalProgress(all));
  }, [all]);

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
  const solved = useMemo(() => {
    const set = new Set(known ?? []);
    for (const [id, p] of Object.entries(local)) if (p.solved) set.add(id);
    return set;
  }, [known, local]);

  const statusOf = (p: TrainProblem): Status =>
    solved.has(p.id) ? "solved" : local[p.id]?.done ? "progress" : "todo";

  const hasProgress = Boolean(known) || Object.keys(local).length > 0;
  const total = all.length;
  const done = all.filter((p) => solved.has(p.id)).length;
  const needle = query.trim().toLocaleLowerCase();
  const filtering = filter !== "all" || statusFilter !== "all" || needle !== "";

  const matches = (p: TrainProblem, g: TrainGroup) =>
    (filter === "all" || p.difficulty === filter) &&
    (statusFilter === "all" || statusOf(p) === statusFilter) &&
    (!needle ||
      p.title.toLocaleLowerCase().includes(needle) ||
      g.topicTitle.toLocaleLowerCase().includes(needle) ||
      Boolean(p.excerpt?.toLocaleLowerCase().includes(needle)));

  const visible = groups
    .map((g) => ({ ...g, all: g.problems, problems: g.problems.filter((p) => matches(p, g)) }))
    .filter((g) => g.problems.length > 0);

  // Something half done comes first; then the first unsolved problem in order.
  const resume = all.find((p) => statusOf(p) === "progress");
  const next = resume ?? all.find((p) => !solved.has(p.id));
  const nextGroup = next ? groups.find((g) => g.problems.includes(next)) : undefined;

  function clearFilters() {
    setFilter("all");
    setStatusFilter("all");
    setQuery("");
  }

  return (
    <div className="flex flex-col gap-2 md:gap-3">
      <NextUp
        problem={next}
        topicTitle={nextGroup?.topicTitle}
        progress={next ? local[next.id] : undefined}
        mode={!next ? "done" : resume ? "resume" : hasProgress ? "next" : "start"}
      />

      <div className={clsx(surface.tray, "flex flex-col gap-2 p-2 md:p-3")}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <SearchField
            label={t("searchLabel")}
            clearLabel={tSearch("clearLabel")}
            placeholder={t("searchPlaceholder")}
            value={query}
            onValueChange={setQuery}
            className="flex-1 basis-56"
          />
          {hasProgress ? (
            <div className="flex items-center gap-2 ps-1">
              <div
                role="meter"
                aria-label={t("progress", { done, total })}
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={done}
                className={clsx(METER_TRACK, "h-1.5 w-24")}
              >
                <div
                  className="h-full rounded-full bg-[var(--color-mint)] transition-[width] duration-[var(--duration-base)] motion-reduce:transition-none"
                  style={{ width: `${total ? (done / total) * 100 : 0}%` }}
                />
              </div>
              <span className="font-mono text-[11px] tabular-nums tracking-wider text-[var(--color-fg-1)]">
                {t("progress", { done, total })}
              </span>
            </div>
          ) : null}
        </div>

        {/* One row of chips that scrolls sideways on narrow screens, fading at both ends. */}
        <div className="-mx-2 flex snap-x scroll-px-2 items-center gap-1 overflow-x-auto px-2 py-1 [mask-image:linear-gradient(to_right,transparent,#000_0.5rem,#000_calc(100%-1.5rem),transparent)] [scrollbar-width:none] md:-mx-3 md:scroll-px-3 md:px-3 [&::-webkit-scrollbar]:hidden">
          <div role="group" aria-label={t("filterLabel")} className="flex shrink-0 items-center gap-1.5">
            {(["all", ...DIFFICULTY_ORDER] as Filter[]).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={filter === d}
                onClick={() => setFilter(d)}
                style={d === "all" ? undefined : chipVar(d)}
                className={clsx(chipClass(filter === d, { solid: true }), "snap-start")}
              >
                <span aria-hidden="true" className={chipIconClass(filter === d)}>
                  {d === "all" ? <LayoutDashboard size={13} /> : <DifficultyIcon difficulty={d} />}
                </span>
                {d === "all" ? t("all") : tDifficulty(d)}
                <span className={chipCountClass(filter === d, { solid: true })}>
                  {d === "all" ? total : all.filter((p) => p.difficulty === d).length}
                </span>
              </button>
            ))}
          </div>
          {hasProgress ? (
            <>
              <span aria-hidden="true" className="mx-1.5 h-5 w-px shrink-0 bg-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)]" />
              <div role="group" aria-label={t("statusLabel")} className="flex shrink-0 items-center gap-1.5">
                {(STATUS_FILTERS.filter((s) => s !== "all") as Status[]).map((s) => {
                  const { icon: Icon, color } = STATUS_LOOK[s];
                  const on = statusFilter === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setStatusFilter((v) => (v === s ? "all" : s))}
                      style={{ "--chip": color } as CSSProperties}
                      className={clsx(chipClass(on, { solid: true }), "snap-start")}
                    >
                      <Icon size={13} aria-hidden="true" className={chipIconClass(on)} />
                      {t(`status.${s}`)}
                      <span className={chipCountClass(on, { solid: true })}>
                        {all.filter((p) => statusOf(p) === s).length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : null}
          {/* Room at the end so the last chip clears the fade. */}
          <span aria-hidden="true" className="w-4 shrink-0" />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 px-2 py-10 text-center">
          <p className="m-0 text-sm text-[var(--color-fg-2)]">{t("noMatch")}</p>
          {filtering ? (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X size={12} aria-hidden="true" />
              {t("clearFilters")}
            </Button>
          ) : null}
        </div>
      ) : (
        visible.map((group) => {
          const groupDone = group.all.filter((p) => solved.has(p.id)).length;
          const groupTotal = group.all.length;
          return (
            <section
              key={group.topicSlug}
              aria-labelledby={`train-${group.topicSlug}`}
              className={clsx(surface.tray, "p-1.5 md:p-3")}
            >
              {/* Below sm the title takes its own row; progress and the read link share the next. */}
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-2 pb-2 pt-1 md:gap-x-4 md:pb-2.5">
                <h3 id={`train-${group.topicSlug}`} className="m-0 min-w-0 basis-full text-base text-balance text-[var(--color-fg-0)] sm:basis-0 sm:flex-1 md:text-lg">
                  {group.topicTitle}
                </h3>
                <div className="flex shrink-0 items-center gap-3 max-sm:w-full max-sm:justify-between">
                  {hasProgress ? (
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true" className={clsx(METER_TRACK, "h-1 w-14")}>
                        <span
                          className="block h-full rounded-full bg-[var(--color-mint)]"
                          style={{ width: `${(groupDone / groupTotal) * 100}%` }}
                        />
                      </span>
                      <span className="font-mono text-[11px] tabular-nums tracking-wider text-[var(--color-fg-3)]">
                        {t("progress", { done: groupDone, total: groupTotal })}
                      </span>
                    </span>
                  ) : null}
                  <Link
                    href={`/${group.branchSlug}/${group.topicSlug}`}
                    aria-label={`${t("readTopic")}: ${group.topicTitle}`}
                    className={buttonVariants({
                      variant: "secondary",
                      size: "sm",
                      className: "nav-link ms-auto max-md:w-8 max-md:px-0",
                    })}
                  >
                    <BookOpen size={13} aria-hidden="true" />
                    <span className="max-md:hidden">{t("readTopic")}</span>
                  </Link>
                </div>
              </div>
              <ul className="m-0 grid list-none grid-cols-1 gap-1.5 p-0 sm:grid-cols-2 md:gap-2 lg:grid-cols-3 2xl:grid-cols-4">
                {group.problems.map((p) => (
                  <li key={p.id}>
                    <ProblemCard
                      problem={p}
                      status={statusOf(p)}
                      stepsDone={solved.has(p.id) ? p.steps : (local[p.id]?.done ?? 0)}
                      difficultyLabel={tDifficulty(p.difficulty)}
                    />
                  </li>
                ))}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}

/** One dot per step, the done ones lit. Decorative: the text says the same. */
function StepDots({ total, done, tone }: { total: number; done: number; tone: string }) {
  return (
    <span aria-hidden="true" className="flex items-center gap-[3px]">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className="size-1.5 rounded-full"
          style={{
            background: i < done ? tone : "color-mix(in srgb, var(--color-fg-4) 80%, transparent)",
          }}
        />
      ))}
    </span>
  );
}

function ProblemCard({
  problem: p,
  status,
  stepsDone,
  difficultyLabel,
}: {
  problem: TrainProblem;
  status: Status;
  stepsDone: number;
  difficultyLabel: string;
}) {
  const t = useTranslations("dashboard.train");
  const tone = status === "solved" ? "var(--color-mint)" : "var(--color-cyan)";
  const action =
    status === "solved" ? t("review") : status === "progress" ? t("continue") : t("start");

  return (
    <article
      style={chipVar(p.difficulty)}
      className={clsx(
        surface.card,
        "group relative flex h-full flex-col gap-2 overflow-hidden p-3 ps-4 focus-within:border-[var(--color-cyan)] hover:border-[var(--color-cyan)] md:gap-2.5 md:p-4 md:ps-5",
        status === "solved" && "bg-[color-mix(in_srgb,var(--color-mint)_4%,var(--color-surface-3))]",
      )}
    >
      {/* The difficulty colour runs down the card's leading edge. */}
      <span
        aria-hidden="true"
        className="absolute inset-y-3 start-0 w-[3px] rounded-e-full bg-[color-mix(in_srgb,var(--chip)_75%,transparent)]"
      />
      <div className="flex min-h-8 items-center gap-2">
        <DifficultyChip difficulty={p.difficulty} label={difficultyLabel} />
        <span className="flex items-center gap-1.5 ui-eyebrow text-[10px] text-[var(--color-fg-3)]">
          <StepDots total={p.steps} done={stepsDone} tone={tone} />
          <span className="tabular-nums">
            {status === "progress" ? t("stepsDone", { done: stepsDone, total: p.steps }) : t("steps", { count: p.steps })}
          </span>
        </span>
        <SaveButton itemKey={makeKey("problem", p.id)} className="relative z-10 ms-auto" />
      </div>

      <h4 className="m-0 text-sm leading-snug text-[var(--color-fg-0)] transition-colors group-hover:text-[var(--color-cyan)] md:text-base">
        <Link
          href={p.href}
          className="nav-link outline-none after:absolute after:inset-0 after:rounded-[var(--radius-tile)] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-[var(--color-cyan)]/50"
        >
          {p.title}
        </Link>
      </h4>

      {p.excerpt ? (
        <p className="m-0 hidden text-[13px] leading-relaxed text-[var(--color-fg-2)] sm:line-clamp-2">
          {p.excerpt}
        </p>
      ) : null}

      <div className="mt-auto flex items-center justify-between gap-2 pt-0.5">
        {status === "solved" ? (
          <span className="inline-flex items-center gap-1 ui-eyebrow text-[10px] text-[var(--color-mint)]">
            <Check size={13} aria-hidden="true" />
            {t("solved")}
          </span>
        ) : (
          <span />
        )}
        <span
          aria-hidden="true"
          className={clsx(
            "inline-flex items-center gap-1 ui-label text-[11px] transition-colors group-hover:text-[var(--color-cyan)]",
            status === "progress" ? "text-[var(--color-cyan)]" : "text-[var(--color-fg-3)]",
          )}
        >
          {action}
          <ArrowRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
          />
        </span>
      </div>
    </article>
  );
}

function NextUp({
  problem,
  topicTitle,
  progress,
  mode,
}: {
  problem?: TrainProblem;
  topicTitle?: string;
  progress?: LocalProgress;
  mode: "start" | "next" | "resume" | "done";
}) {
  const t = useTranslations("dashboard.train");
  const tDifficulty = useTranslations("common.problems.difficulty");

  return (
    <section
      aria-label={t(`next.${mode}`)}
      style={problem ? chipVar(problem.difficulty) : undefined}
      className={clsx(
        surface.card,
        "relative grid grid-cols-1 gap-3 overflow-hidden p-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-6 md:p-6",
      )}
    >
      {/* A faint wash in the problem's colour from the leading corner. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -start-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--chip,var(--color-mint))_16%,transparent),transparent)]"
      />
      <div className="relative flex min-w-0 flex-col gap-2">
        <span className="ui-eyebrow text-[11px] text-[var(--color-cyan-dim)]">
          {t(`next.${mode}`)}
        </span>
        {problem ? (
          <>
            <h2 className="m-0 text-xl leading-tight tracking-tight text-[var(--color-fg-0)] md:text-2xl">
              {problem.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <DifficultyChip difficulty={problem.difficulty} label={tDifficulty(problem.difficulty)} />
              {topicTitle ? <span className="text-sm text-[var(--color-fg-2)]">{topicTitle}</span> : null}
              <span className="flex items-center gap-1.5 ui-eyebrow text-[10px] text-[var(--color-fg-3)]">
                <StepDots total={problem.steps} done={progress?.done ?? 0} tone="var(--color-cyan)" />
                {progress?.done
                  ? t("stepsDone", { done: progress.done, total: problem.steps })
                  : t("steps", { count: problem.steps })}
              </span>
            </div>
            {problem.excerpt ? (
              <p className="m-0 max-w-[68ch] text-sm leading-relaxed text-[var(--color-fg-1)] max-md:line-clamp-2">
                {problem.excerpt}
              </p>
            ) : null}
          </>
        ) : (
          <>
            <h2 className="m-0 text-xl leading-tight tracking-tight text-[var(--color-fg-0)] md:text-2xl">
              {t("next.doneTitle")}
            </h2>
            <p className="m-0 text-sm text-[var(--color-fg-1)]">{t("next.doneText")}</p>
          </>
        )}
      </div>
      {problem ? (
        <Link
          href={problem.href}
          className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link relative" })}
        >
          {mode === "resume" ? t("continue") : t("start")}
          <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
        </Link>
      ) : null}
    </section>
  );
}
