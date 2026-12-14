"use client";

import type { CSSProperties } from "react";
import { clsx } from "clsx";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isAskPath, MENU_ITEMS } from "./menu-items";
import { useActiveItem } from "./use-active-item";
import styles from "./app-shell.module.css";

const TABS = MENU_ITEMS.filter((item) => item.tab);

/**
 * The signed-in area's navigation on a phone: a floating bar at the thumb.
 * It steps aside while the keyboard is up, and in Ask on a screen too short
 * to hold both it and the conversation (see app-shell.module.css).
 */
export function BottomTabs() {
  const t = useTranslations("dashboard.menu");
  const { pathname, current, active, go } = useActiveItem();
  const index = TABS.findIndex((item) => item.id === active);

  return (
    <nav aria-label={t("label")} data-ask={isAskPath(pathname)} className={styles.tabs}>
      {index >= 0 ? (
        <span
          aria-hidden="true"
          className={styles.tabHighlight}
          style={{ "--i": index, "--n": TABS.length } as CSSProperties}
        />
      ) : null}
      {TABS.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.id}
            href={item.href}
            onNavigate={() => go(item.id)}
            aria-current={item.id === current ? "page" : undefined}
            data-active={item.id === active}
            className={clsx("nav-link", styles.tab)}
          >
            <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
            <span>{t(item.id)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
