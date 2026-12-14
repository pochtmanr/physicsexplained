"use client";

import { useRef, useState, type CSSProperties, type FocusEvent, type PointerEvent } from "react";
import { clsx } from "clsx";
import { ChevronsLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import surface from "@/components/sections/surface.module.css";
import { useSaved } from "@/lib/saved/client-store";
import type { MenuChoice } from "./menu-cookie";
import { MENU_ITEMS, type MenuItem } from "./menu-items";
import { useActiveItem } from "./use-active-item";
import { useMenuState } from "./use-menu-state";
import styles from "./app-shell.module.css";

const MAIN = MENU_ITEMS.filter((i) => i.group === "main");
const ACCOUNT = MENU_ITEMS.filter((i) => i.group === "account");

export interface SideMenuProps {
  user: { name: string | null; email: string | null; avatarUrl: string | null };
  planLabel: string;
  percentUsed: number;
  /** Counts as the server saw them; the saved count then follows the browser. */
  savedCount: number;
  solvedCount: number;
  problemTotal: number;
  /** The reader's choice from the cookie; leave out when there is none. */
  initialCollapsed?: MenuChoice;
}

interface Tip {
  text: string;
  count: string | null;
  /** Middle of the row it belongs to, from the top of the rail. */
  top: number;
}

/** Where the highlight sits: main rows count from the top, account rows from the foot. */
function highlightAt(id: MenuItem["id"]): string {
  const main = MAIN.findIndex((i) => i.id === id);
  if (main >= 0) return `calc(${main} * var(--step))`;
  const fromEnd = ACCOUNT.length - ACCOUNT.findIndex((i) => i.id === id);
  return `calc(100% - ${fromEnd} * var(--step) + var(--row-gap))`;
}

/**
 * The signed-in area's side menu (768px and up): sections on top, account at
 * the foot. Either the full menu or a strip of icons: the reader's choice, or
 * by window width until there is one.
 */
export function SideMenu({
  user,
  planLabel,
  percentUsed,
  savedCount,
  solvedCount,
  problemTotal,
  initialCollapsed = null,
}: SideMenuProps) {
  const t = useTranslations("dashboard.menu");
  const saved = useSaved();
  const { current, active, go } = useActiveItem();
  const { choice, open, toggled, toggle } = useMenuState(initialCollapsed);

  const railRef = useRef<HTMLElement>(null);
  // The last tip stays in place while it fades out.
  const [tip, setTip] = useState<Tip | null>(null);
  const [tipShown, setTipShown] = useState(false);
  const hideTip = () => setTipShown(false);

  /** Shows `text` beside the row on hover and keyboard focus (seen on the strip only). */
  const tipProps = (text: string, count: string | null = null) => {
    const show = (row: HTMLElement) => {
      const rail = railRef.current;
      if (!rail) return;
      const box = row.getBoundingClientRect();
      setTip({ text, count, top: box.top + box.height / 2 - rail.getBoundingClientRect().top });
      setTipShown(true);
    };
    return {
      onPointerEnter: (e: PointerEvent<HTMLElement>) => {
        if (e.pointerType !== "touch") show(e.currentTarget);
      },
      onPointerLeave: hideTip,
      onPointerDown: hideTip,
      onFocus: (e: FocusEvent<HTMLElement>) => {
        if (e.currentTarget.matches(":focus-visible")) show(e.currentTarget);
      },
      onBlur: hideTip,
    };
  };

  const liveSaved = saved.status === "ready" ? saved.keys.size : savedCount;

  const badge = (item: MenuItem): string | null => {
    if (item.id === "saved") return liveSaved > 0 ? String(liveSaved) : null;
    if (item.id === "train") return `${solvedCount}/${problemTotal}`;
    return null;
  };

  const row = (item: MenuItem) => {
    const Icon = item.icon;
    const label = t(item.id);
    const count = badge(item);
    return (
      <li key={item.id}>
        <Link
          href={item.href}
          onNavigate={() => go(item.id)}
          aria-current={item.id === current ? "page" : undefined}
          data-active={item.id === active}
          className={clsx("nav-link", styles.item)}
          {...tipProps(label, count)}
        >
          <span className={styles.inner}>
            <span className={styles.iconCell}>
              <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className={styles.label}>{label}</span>
            {count ? <span className={styles.badge}>{count}</span> : null}
          </span>
        </Link>
      </li>
    );
  };

  const display = user.name ?? user.email ?? t("account");
  const toggleLabel = open ? t("collapse") : t("expand");

  return (
    <aside
      ref={railRef}
      data-menu={choice === null ? "auto" : choice ? "collapsed" : "open"}
      data-animate={toggled}
      className={styles.rail}
      onKeyDown={(e) => {
        if (e.key === "Escape") hideTip();
      }}
    >
      <div className={clsx(surface.shell, styles.panel)}>
        <nav
          aria-label={t("label")}
          className={clsx("no-scrollbar", styles.list)}
          onScroll={hideTip}
        >
          <div className={styles.track}>
            {active ? (
              <div aria-hidden="true" className={styles.highlightClip}>
                <div
                  className={styles.highlight}
                  style={{ "--at": highlightAt(active) } as CSSProperties}
                />
              </div>
            ) : null}
            <ul className={styles.group}>{MAIN.map(row)}</ul>
            <div className={styles.rule} />
            <ul className={styles.group}>{ACCOUNT.map(row)}</ul>
          </div>
        </nav>

        <button
          type="button"
          onClick={() => {
            hideTip();
            toggle();
          }}
          aria-label={toggleLabel}
          aria-expanded={open}
          className={clsx("mt-2", styles.item)}
          {...tipProps(toggleLabel)}
        >
          <span className={styles.inner}>
            <span className={styles.iconCell}>
              <span aria-hidden="true" className={styles.chevron}>
                <ChevronsLeft size={16} strokeWidth={1.6} />
              </span>
            </span>
            {/* Only seen while the menu is open, so it never has to change. */}
            <span className={styles.label}>{t("collapse")}</span>
          </span>
        </button>

        <Link
          href="/dashboard/account"
          onNavigate={() => go("account")}
          className={clsx("nav-link", styles.user)}
          {...tipProps(display)}
        >
          <span className={styles.inner}>
            <span className={styles.iconCell}>
              {user.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.avatarUrl}
                  alt=""
                  width={28}
                  height={28}
                  referrerPolicy="no-referrer"
                  className={styles.avatar}
                />
              ) : (
                <span aria-hidden="true" className={styles.avatar}>
                  {display.slice(0, 1).toUpperCase()}
                </span>
              )}
            </span>
            <span className={styles.label}>
              <span className={styles.userName}>{display}</span>
              <span className={styles.userPlan}>
                {t("planUsage", { plan: planLabel, percent: percentUsed })}
              </span>
            </span>
          </span>
        </Link>
      </div>

      <div
        aria-hidden="true"
        data-shown={tipShown}
        className={styles.tip}
        style={{ top: tip?.top ?? 0 }}
      >
        {tip?.text}
        {tip?.count ? <span className={styles.tipCount}>{tip.count}</span> : null}
      </div>
    </aside>
  );
}
