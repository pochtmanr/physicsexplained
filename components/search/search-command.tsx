"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { clsx } from "clsx";
import {
  ArrowRight,
  Atom,
  BookOpen,
  ChevronRight,
  GitBranch,
  Layers,
  Plus,
  Search,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { BRANCHES } from "@/lib/content/branches";
import { GLOSSARY } from "@/lib/content/glossary";
import { PHYSICISTS } from "@/lib/content/physicists";
import { useFocusTrap } from "@/lib/hooks/use-focus-trap";
import { useRecentTopics } from "@/lib/nav/recent";
import { buildNavTree, findTopic, type NavBranch, type NavLabels } from "@/lib/nav/tree";
import {
  branchEntry,
  buildSearchIndex,
  topicEntry,
  type SearchIndexLabels,
} from "@/lib/search/build-index";
import {
  prepareEntries,
  search,
  splitHighlight,
  type HighlightRange,
  type PreparedEntry,
  type SearchCategory,
  type SearchEntry,
} from "@/lib/search/match";
import styles from "./search-command.module.css";

/* ------------------------------------------------------------------ */
/*  Categories and filters                                             */
/* ------------------------------------------------------------------ */

const CATEGORY_ICONS: Record<SearchCategory, LucideIcon> = {
  topic: Atom,
  branch: GitBranch,
  module: Layers,
  physicist: User,
  dictionary: BookOpen,
};

const CATEGORY_LABEL_KEYS = {
  topic: "categoryTopic",
  branch: "categoryBranch",
  module: "categoryModule",
  physicist: "categoryPhysicist",
  dictionary: "categoryDictionary",
} as const satisfies Record<SearchCategory, string>;

type FilterId = "all" | "topic" | "branch" | "physicist" | "dictionary";

/** The chips under the input. Modules sit with their branches. */
const FILTERS: readonly {
  id: FilterId;
  labelKey: "filterAll" | (typeof CATEGORY_LABEL_KEYS)[SearchCategory];
  categories?: readonly SearchCategory[];
}[] = [
  { id: "all", labelKey: "filterAll" },
  { id: "topic", labelKey: "categoryTopic", categories: ["topic"] },
  { id: "branch", labelKey: "categoryBranch", categories: ["branch", "module"] },
  { id: "physicist", labelKey: "categoryPhysicist", categories: ["physicist"] },
  { id: "dictionary", labelKey: "categoryDictionary", categories: ["dictionary"] },
];

const FILTER_OF: Record<SearchCategory, FilterId> = {
  topic: "topic",
  branch: "branch",
  module: "branch",
  physicist: "physicist",
  dictionary: "dictionary",
};

/** Hits per category with every category shown, and with one chip chosen. */
const LIMIT_ALL = 6;
const LIMIT_FILTERED = 30;
const RECENT_SHOWN = 4;

/* ------------------------------------------------------------------ */
/*  Index: built on first open, then kept                              */
/* ------------------------------------------------------------------ */

interface SearchData {
  tree: readonly NavBranch[];
  index: readonly PreparedEntry[];
}

/**
 * The localised index, or null until `enabled`. Everything comes from the
 * registries and the messages already in the page: no request is made.
 */
function useSearchData(enabled: boolean): SearchData | null {
  const tBranches = useTranslations("home.branches");
  const tTopics = useTranslations("home.topics");
  const tPhysicists = useTranslations("common.pages.physicists");
  const tDictionary = useTranslations("common.pages.dictionary");

  return useMemo(() => {
    if (!enabled) return null;
    const tree = buildNavTree(BRANCHES, {
      branches: tBranches.raw("items") as NavLabels["branches"],
      modules: tTopics.raw("modules") as NavLabels["modules"],
      topics: tTopics.raw("items") as NavLabels["topics"],
    });
    const entries = buildSearchIndex({
      tree,
      registry: BRANCHES,
      physicists: PHYSICISTS,
      glossary: GLOSSARY,
      labels: {
        nationalities: tPhysicists.raw("nationalities") as SearchIndexLabels["nationalities"],
        glossaryCategories: tDictionary.raw(
          "categorySingular",
        ) as SearchIndexLabels["glossaryCategories"],
      },
    });
    return { tree, index: prepareEntries(entries) };
  }, [enabled, tBranches, tTopics, tPhysicists, tDictionary]);
}

/* ------------------------------------------------------------------ */
/*  Mount point: the shortcut, and whether the dialog is open          */
/* ------------------------------------------------------------------ */

/**
 * The site search. Opens on Cmd/Ctrl+K, which is also what the nav's search
 * button and the phone sheet dispatch. The dialog itself is mounted only
 * while open, so it starts clean every time.
 */
export function SearchCommand() {
  const [open, setOpen] = useState(false);
  // The index is built the first time the dialog is asked for.
  const [wanted, setWanted] = useState(false);
  const pathname = usePathname();
  const data = useSearchData(wanted);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key?.toLowerCase() === "k") {
        e.preventDefault();
        setWanted(true);
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Any navigation closes it, including back/forward.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const close = useCallback(() => setOpen(false), []);

  if (!open || !data) return null;
  return <SearchDialog data={data} pathname={pathname} onClose={close} />;
}

/* ------------------------------------------------------------------ */
/*  Dialog                                                             */
/* ------------------------------------------------------------------ */

type Row =
  | {
      kind: "entry";
      id: string;
      entry: SearchEntry;
      ranges: readonly HighlightRange[];
      /** Position among the rows the keyboard can reach, or null if disabled. */
      nav: number | null;
    }
  | { kind: "more"; id: string; filter: FilterId; label: string; nav: number };

interface Section {
  key: string;
  label: string;
  /** Total matches, shown beside the label. */
  count?: number;
  rows: Row[];
  /** A line under the rows, when some matches were cut off. */
  note?: string;
}

interface DialogProps {
  data: SearchData;
  /** Locale-free path of the page behind the dialog. */
  pathname: string;
  onClose: () => void;
}

function SearchDialog({ data, pathname, onClose }: DialogProps) {
  const t = useTranslations("common.search");
  const router = useRouter();
  const recentRaw = useRecentTopics();
  const baseId = useId();
  const listId = `${baseId}-list`;

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterId>("all");
  const [active, setActive] = useState(0);

  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const trayRef = useRef<HTMLDivElement>(null);
  // Only a key press scrolls the list; pointing at a row must not move it.
  const scrollToActive = useRef(false);

  // Focus goes to the input, stays inside, and returns to the trigger on close.
  useFocusTrap(dialogRef, true, inputRef);

  /* --- Lock body scroll (compensate for the scrollbar's width) --- */
  useEffect(() => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbarWidth}px`;
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, []);

  /* --- Follow the visible area, so a phone keyboard does not cover results ---
     iOS keeps fixed elements on the layout viewport and slides the visual one
     over it when the keyboard opens; the phone sheet is pinned to the visual
     one (height and offset), so it always ends right above the keyboard. */
  useEffect(() => {
    const viewport = window.visualViewport;
    const overlay = overlayRef.current;
    if (!viewport || !overlay) return;
    const update = () => {
      overlay.style.setProperty("--search-vh", `${viewport.height}px`);
      overlay.style.setProperty("--search-vt", `${Math.max(0, viewport.offsetTop)}px`);
    };
    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
    };
  }, []);

  /* --- Results --- */
  const trimmed = query.trim();
  const filterDef = FILTERS.find((f) => f.id === filter) ?? FILTERS[0];

  const results = useMemo(
    () =>
      search(data.index, trimmed, {
        categories: filterDef.categories,
        limit: filterDef.categories ? LIMIT_FILTERED : LIMIT_ALL,
      }),
    [data.index, trimmed, filterDef],
  );

  const filterCount = useCallback(
    (f: (typeof FILTERS)[number]) =>
      f.categories
        ? f.categories.reduce((sum, category) => sum + results.counts[category], 0)
        : results.total,
    [results],
  );

  /* --- Sections to render, and the flat list the keyboard walks --- */
  const { sections, options } = useMemo(() => {
    const sections: Section[] = [];
    const options: Row[] = [];
    let serial = 0;
    const nextId = () => `${baseId}-option-${serial++}`;

    const entryRow = (entry: SearchEntry, ranges: readonly HighlightRange[] = []): Row => {
      const row: Row = {
        kind: "entry",
        id: nextId(),
        entry,
        ranges,
        nav: entry.href === null ? null : options.length,
      };
      if (row.nav !== null) options.push(row);
      return row;
    };

    if (!trimmed) {
      // Nothing typed yet: where the reader was, then the ways in.
      const recent = recentRaw
        .map((r) => findTopic(data.tree, r.branch, r.topic))
        .filter((loc) => loc !== null)
        .filter((loc) => loc.topic.live && loc.topic.href !== pathname)
        .slice(0, RECENT_SHOWN);
      if (recent.length > 0) {
        sections.push({
          key: "recent",
          label: t("continueReading"),
          rows: recent.map((loc) => entryRow(topicEntry(loc))),
        });
      }
      const live = data.tree.filter((branch) => branch.live);
      if (live.length > 0) {
        sections.push({
          key: "branches",
          label: t("browseBranches"),
          rows: live.map((branch) => entryRow(branchEntry(branch))),
        });
      }
      return { sections, options };
    }

    for (const group of results.groups) {
      const label = t(CATEGORY_LABEL_KEYS[group.category]);
      const rows = group.hits.map((hit) => entryRow(hit.entry, hit.ranges));
      const rest = group.total - group.hits.length;
      let note: string | undefined;
      if (rest > 0 && filter === "all") {
        // One more row: narrow the list to this kind of result.
        const row: Row = {
          kind: "more",
          id: nextId(),
          filter: FILTER_OF[group.category],
          label: t("moreInCategory", { count: rest, category: label }),
          nav: options.length,
        };
        options.push(row);
        rows.push(row);
      } else if (rest > 0) {
        note = t("moreRefine", { count: rest });
      }
      sections.push({ key: group.category, label, count: group.total, rows, note });
    }
    return { sections, options };
  }, [baseId, data.tree, filter, pathname, recentRaw, results, t, trimmed]);

  const activeIndex = Math.min(active, options.length - 1);
  const activeRow = options[activeIndex] as Row | undefined;
  const activeId = activeRow?.id;

  /* --- Keep the active row in view when the keyboard moves it --- */
  useEffect(() => {
    if (!scrollToActive.current) return;
    scrollToActive.current = false;
    if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  /* --- A new list starts at its top --- */
  useEffect(() => {
    trayRef.current?.scrollTo({ top: 0 });
  }, [trimmed, filter]);

  const changeQuery = (value: string) => {
    setQuery(value);
    setActive(0);
  };

  const changeFilter = (next: FilterId) => {
    setFilter(next);
    setActive(0);
  };

  const activate = (row: Row) => {
    if (row.kind === "more") {
      changeFilter(row.filter);
      inputRef.current?.focus();
      return;
    }
    if (row.entry.href === null) return;
    onClose();
    // The locale-aware router: the href has no locale prefix.
    router.push(row.entry.href);
  };

  const move = (to: number) => {
    if (options.length === 0) return;
    scrollToActive.current = true;
    setActive((to + options.length) % options.length);
  };

  /* --- Keys that work anywhere in the dialog --- */
  const onDialogKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  /* --- Keys of the combobox: the list is driven from the input --- */
  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Enter and arrows belong to the input method while it is composing.
    if (e.nativeEvent.isComposing) return;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        move(activeIndex + 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        move(activeIndex - 1);
        break;
      case "Home":
        e.preventDefault();
        move(0);
        break;
      case "End":
        e.preventDefault();
        move(options.length - 1);
        break;
      case "Enter":
        e.preventDefault();
        if (activeRow) activate(activeRow);
        break;
    }
  };

  const shown = filterCount(filterDef);
  const filterLabel = t(filterDef.labelKey);

  return (
    <div ref={overlayRef} className={styles.overlay}>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t("dialogLabel")}
        className={styles.dialog}
        onKeyDown={onDialogKeyDown}
      >
        {/* Input row */}
        <div className={styles.head}>
          <div className={styles.field}>
            <Search aria-hidden="true" size={18} strokeWidth={1.5} className={styles.fieldIcon} />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-label={t("dialogLabel")}
              aria-expanded={options.length > 0}
              aria-controls={listId}
              aria-activedescendant={activeId}
              aria-autocomplete="list"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              enterKeyHint="go"
              value={query}
              onChange={(e) => changeQuery(e.target.value)}
              onKeyDown={onInputKeyDown}
              placeholder={t("placeholder")}
              className={styles.input}
            />
            {query ? (
              <button
                type="button"
                className={styles.iconButton}
                aria-label={t("clearLabel")}
                onClick={() => {
                  changeQuery("");
                  inputRef.current?.focus();
                }}
              >
                <X aria-hidden="true" size={16} strokeWidth={1.5} />
              </button>
            ) : null}
          </div>
          <button
            type="button"
            className={clsx(styles.iconButton, styles.close)}
            aria-label={t("closeLabel")}
            onClick={onClose}
          >
            <X aria-hidden="true" size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Category chips, once there is something to count */}
        {trimmed ? (
          <div role="group" aria-label={t("filtersLabel")} className={clsx(styles.filters, "no-scrollbar")}>
            {FILTERS.map((f) => {
              const count = filterCount(f);
              const pressed = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  className={styles.chip}
                  aria-pressed={pressed}
                  disabled={count === 0 && !pressed}
                  onClick={() => changeFilter(f.id)}
                >
                  <span>{t(f.labelKey)}</span>
                  <span className={styles.chipCount}>{count}</span>
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Results */}
        <div ref={trayRef} className={styles.tray}>
          <div
            id={listId}
            role="listbox"
            aria-label={trimmed ? t("resultsLabel") : t("suggestionsLabel")}
          >
            {sections.map((section) => {
              const labelId = `${baseId}-group-${section.key}`;
              return (
                <div
                  key={section.key}
                  role="group"
                  aria-labelledby={labelId}
                  className={styles.group}
                >
                  <div className={styles.groupLabel}>
                    <span id={labelId}>{section.label}</span>
                    {section.count !== undefined ? (
                      <span aria-hidden="true" className={styles.groupCount}>
                        {section.count}
                      </span>
                    ) : null}
                  </div>
                  {section.rows.map((row) => (
                    <ResultRow
                      key={row.id}
                      row={row}
                      selected={row.id === activeId}
                      minutesLabel={(count) => t("minutes", { count })}
                      soonLabel={t("comingSoon")}
                      onPoint={() => {
                        if (row.nav !== null && row.nav !== activeIndex) setActive(row.nav);
                      }}
                      onChoose={() => activate(row)}
                    />
                  ))}
                  {section.note ? <p className={styles.note}>{section.note}</p> : null}
                </div>
              );
            })}
          </div>

          {trimmed && sections.length === 0 ? (
            <div className={styles.empty}>
              <p className={styles.emptyTitle}>
                {filter !== "all" && results.total > 0
                  ? t("emptyNoResultsIn", { category: filterLabel, query: trimmed })
                  : t("emptyNoResults", { query: trimmed })}
              </p>
              {filter !== "all" && results.total > 0 ? (
                <button
                  type="button"
                  className={styles.textButton}
                  onClick={() => {
                    changeFilter("all");
                    inputRef.current?.focus();
                  }}
                >
                  {t("showAll", { count: results.total })}
                </button>
              ) : (
                <p className={styles.emptyHint}>{t("emptyNoResultsHint")}</p>
              )}
            </div>
          ) : null}
        </div>

        {/* Announced to screen readers as the list changes */}
        <div role="status" aria-live="polite" className="sr-only">
          {trimmed ? t("resultCount", { count: shown }) : ""}
        </div>

        {/* Keyboard hints (hidden on touch devices) */}
        <div className={styles.foot} aria-hidden="true">
          <div className={styles.hints}>
            <span className={styles.hint}>
              <kbd dir="ltr" className={styles.key}>↑↓</kbd>
              {t("hintNavigate")}
            </span>
            <span className={styles.hint}>
              <kbd dir="ltr" className={styles.key}>↵</kbd>
              {t("hintOpen")}
            </span>
          </div>
          <span className={styles.hint}>
            <kbd dir="ltr" className={styles.key}>esc</kbd>
            {t("hintClose")}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  One row of the list                                                */
/* ------------------------------------------------------------------ */

interface RowProps {
  row: Row;
  selected: boolean;
  minutesLabel: (count: number) => string;
  soonLabel: string;
  onPoint: () => void;
  onChoose: () => void;
}

/**
 * An option of the listbox. Focus never leaves the input (the combobox
 * pattern), so rows are not focusable: the input's aria-activedescendant
 * names the active one, and a press must not steal focus.
 */
function ResultRow({ row, selected, minutesLabel, soonLabel, onPoint, onChoose }: RowProps) {
  const shared = {
    id: row.id,
    role: "option",
    "aria-selected": selected,
    // pointermove, not mouseenter: rows sliding under a still pointer while
    // the list scrolls must not change the selection. A finger dragging the
    // list is a scroll, not a pointing, so touch is left out.
    onPointerMove: (e: React.PointerEvent) => {
      if (e.pointerType !== "touch") onPoint();
    },
    onMouseDown: (e: React.MouseEvent) => e.preventDefault(),
    onClick: onChoose,
  } as const;

  if (row.kind === "more") {
    return (
      <div {...shared} className={clsx(styles.row, styles.rowMore)}>
        <Plus aria-hidden="true" size={16} strokeWidth={1.5} className={styles.rowIcon} />
        <div className={styles.rowBody}>
          <span className={styles.title}>{row.label}</span>
        </div>
      </div>
    );
  }

  const { entry } = row;
  const Icon = CATEGORY_ICONS[entry.category];
  const disabled = entry.href === null;

  return (
    <div {...shared} aria-disabled={disabled || undefined} className={styles.row}>
      <Icon aria-hidden="true" size={16} strokeWidth={1.5} className={styles.rowIcon} />
      <div className={styles.rowBody}>
        <span className={styles.title}>
          {splitHighlight(entry.title, row.ranges).map((segment, i) =>
            segment.match ? (
              <mark key={i} className={styles.mark}>
                {segment.text}
              </mark>
            ) : (
              segment.text
            ),
          )}
        </span>
        {entry.crumbs ? (
          <span className={styles.subtitle}>
            {entry.crumbs.map((crumb, i) => (
              <span key={i}>
                {i > 0 ? <span className="sr-only">, </span> : null}
                {i > 0 ? (
                  <ChevronRight
                    aria-hidden="true"
                    size={11}
                    strokeWidth={1.5}
                    className={clsx(styles.crumbSep, "rtl:-scale-x-100")}
                  />
                ) : null}
                {crumb}
              </span>
            ))}
          </span>
        ) : entry.subtitle ? (
          <span className={styles.subtitle}>{entry.subtitle}</span>
        ) : null}
      </div>
      {disabled ? (
        <span className={styles.soon}>{soonLabel}</span>
      ) : (
        <>
          {entry.minutes !== undefined ? (
            <span className={styles.meta}>{minutesLabel(entry.minutes)}</span>
          ) : null}
          <ArrowRight
            aria-hidden="true"
            size={14}
            strokeWidth={1.5}
            className={clsx(styles.enter, "rtl:-scale-x-100")}
          />
        </>
      )}
    </div>
  );
}
