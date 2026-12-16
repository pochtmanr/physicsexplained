"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { ArrowRight } from "@/components/ui/icons";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { NavBranch, NavLocation } from "@/lib/nav/tree";
import { branchIcon } from "@/components/ui/branch-icons";
import surface from "@/components/sections/surface.module.css";
import { useHoverActivate } from "./nav-panel";
import styles from "./nav.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

interface Props {
  tree: readonly NavBranch[];
  /** The topic page the reader is on, if any. */
  location: NavLocation | null;
  /** The branch page the reader is on, if any. */
  currentBranch: NavBranch | null;
  /** Recently opened topics, most recent first. */
  recent: readonly NavLocation[];
  /** The topic after the most recent one. */
  next: NavLocation | null;
  onNavigate: () => void;
}

/**
 * Branch → module → topic, three panes side by side. Pointing at (or
 * focusing) a row fills the pane after it; every row is also a link to its
 * own page. Mounted only while open, so it always starts where the reader is.
 */
export function NavMenuBranches({
  tree,
  location,
  currentBranch,
  recent,
  next,
  onNavigate,
}: Props) {
  const t = useTranslations("common.nav");
  const tBranches = useTranslations("home.branches");

  const start =
    location ??
    (currentBranch
      ? { branch: currentBranch, module: currentBranch.modules[0] }
      : (recent[0] ?? null));
  const fallback = tree.find((b) => b.live && b.modules.length > 0) ?? tree[0];

  const [branchSlug, setBranchSlug] = useState(start?.branch.slug ?? fallback.slug);
  const [moduleSlug, setModuleSlug] = useState<string | null>(
    start?.module?.slug ?? fallback.modules[0]?.slug ?? null,
  );

  const branch = tree.find((b) => b.slug === branchSlug) ?? fallback;
  const activeModule =
    branch.modules.find((m) => m.slug === moduleSlug) ?? branch.modules[0] ?? null;

  const showBranch = (slug: string) => {
    if (slug === branchSlug) return;
    setBranchSlug(slug);
    // Returning to the reader's own branch reopens their module.
    setModuleSlug(location?.branch.slug === slug ? location.module.slug : null);
  };

  const branchHover = useHoverActivate(showBranch);
  const moduleHover = useHoverActivate(setModuleSlug);

  return (
    <>
      <div
        className={clsx(
          surface.tray,
          styles.panes,
          "h-[min(27rem,calc(100dvh-var(--nav-h)-9rem))] grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)_minmax(0,1.35fr)]",
        )}
      >
        {/* 1. Branches */}
        <div data-nav-pane className={styles.pane}>
          <div className={styles.paneLabel}>{t("branches")}</div>
          {tree.map((b) => (
            <Link
              key={b.slug}
              href={b.href}
              data-nav-row
              data-active={b.slug === branch.slug}
              data-current={
                (location?.branch.slug ?? currentBranch?.slug) === b.slug || undefined
              }
              data-muted={!b.live || undefined}
              className={clsx("nav-link", styles.row)}
              onPointerEnter={branchHover.hover(b.slug)}
              onPointerLeave={branchHover.cancel}
              onFocus={() => showBranch(b.slug)}
              onClick={onNavigate}
            >
              <span className={styles.rowIndex}>
                {(() => {
                  const Icon = branchIcon(b.slug);
                  return Icon ? <Icon size={16} aria-hidden="true" swap /> : b.eyebrow;
                })()}
              </span>
              <span className={styles.rowTitle}>{b.title}</span>
              {b.live ? (
                <span className={styles.rowMeta}>{b.liveCount}</span>
              ) : (
                <span className={clsx(styles.chip, styles.chipSoon)}>
                  {tBranches("comingSoon")}
                </span>
              )}
            </Link>
          ))}
        </div>

        {branch.modules.length === 0 ? (
          <div className="col-span-2 flex flex-col items-start justify-center gap-4 p-6">
            <p className="max-w-[40ch] text-sm text-[var(--color-fg-1)]">
              {branch.subtitle}
            </p>
            <p className="ui-eyebrow text-xs text-[var(--color-fg-3)]">
              {t("branchInProgress")}
            </p>
          </div>
        ) : (
          <>
            {/* 2. Modules of the branch */}
            <div data-nav-pane className={styles.pane}>
              <div className={styles.paneLabel}>{t("modules")}</div>
              {branch.modules.map((m) => {
                const shared = {
                  "data-nav-row": true,
                  "data-active": m.slug === activeModule?.slug,
                  "data-current": location?.module.slug === m.slug || undefined,
                  onPointerEnter: moduleHover.hover(m.slug),
                  onPointerLeave: moduleHover.cancel,
                  onFocus: () => setModuleSlug(m.slug),
                };
                const body = (
                  <>
                    <span className={styles.rowIndex}>{pad(m.index)}</span>
                    <span className={styles.rowTitle}>{m.title}</span>
                    {m.href ? (
                      <span className={styles.rowMeta}>{m.liveCount}</span>
                    ) : (
                      <span className={clsx(styles.chip, styles.chipSoon)}>
                        {tBranches("comingSoon")}
                      </span>
                    )}
                  </>
                );
                return m.href ? (
                  <Link
                    key={m.slug}
                    href={m.href}
                    className={clsx("nav-link", styles.row)}
                    onClick={onNavigate}
                    {...shared}
                  >
                    {body}
                  </Link>
                ) : (
                  // Nothing to open yet, but still focusable so its topics can be read.
                  <button
                    key={m.slug}
                    type="button"
                    data-muted
                    className={styles.row}
                    {...shared}
                  >
                    {body}
                  </button>
                );
              })}
            </div>

            {/* 3. Topics of the module, in reading order */}
            <div data-nav-pane className={styles.pane}>
              <div className={styles.paneLabel}>{t("topics")}</div>
              {activeModule?.topics.map((topic) =>
                topic.live ? (
                  <Link
                    key={topic.slug}
                    href={topic.href}
                    data-nav-row
                    data-current={location?.topic.slug === topic.slug || undefined}
                    aria-current={
                      location?.topic.slug === topic.slug ? "page" : undefined
                    }
                    className={clsx("nav-link", styles.row)}
                    onClick={onNavigate}
                  >
                    <span className={styles.rowIndex}>
                      {topic.fig === null ? "·" : pad(topic.fig)}
                    </span>
                    <span className={styles.rowTitle}>{topic.title}</span>
                    <span className={styles.rowMeta}>
                      {t("minutes", { count: topic.minutes })}
                    </span>
                  </Link>
                ) : (
                  <div key={topic.slug} data-muted className={styles.row}>
                    <span className={styles.rowIndex}>
                      {topic.fig === null ? "·" : pad(topic.fig)}
                    </span>
                    <span className={styles.rowTitle}>{topic.title}</span>
                    <span className={styles.rowMeta}>{tBranches("comingSoon")}</span>
                  </div>
                ),
              )}
            </div>
          </>
        )}
      </div>

      <div className={styles.strip}>
        {recent.length > 0 ? (
          <>
            <span className={styles.stripLabel}>{t("continueReading")}</span>
            {recent.slice(0, 3).map((r) => (
              <Link
                key={r.topic.href}
                href={r.topic.href}
                className={clsx("nav-link", styles.chip)}
                onClick={onNavigate}
              >
                <span className={styles.chipText}>{r.topic.title}</span>
              </Link>
            ))}
            {next ? (
              <Link
                href={next.topic.href}
                className={clsx("nav-link", styles.chip)}
                data-active="true"
                onClick={onNavigate}
              >
                <span>{t("next")}</span>
                <span className={styles.chipText}>{next.topic.title}</span>
              </Link>
            ) : null}
          </>
        ) : null}
        <Link
          href={branch.href}
          className={clsx("nav-link", styles.link, "ms-auto")}
          onClick={onNavigate}
        >
          {t("allOfBranch", { branch: branch.title })}
          <ArrowRight aria-hidden="true" size={14} className="rtl:-scale-x-100" />
        </Link>
      </div>
    </>
  );
}
