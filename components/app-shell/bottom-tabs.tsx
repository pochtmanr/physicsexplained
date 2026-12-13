"use client";

import { clsx } from "clsx";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { isActiveItem, isAskPath, MENU_ITEMS } from "./menu-items";
import styles from "./app-shell.module.css";

/**
 * The signed-in area's navigation on a phone: a floating bar at the thumb.
 * Hidden inside a chat, where the composer owns the foot of the screen (the
 * chat's own drawer links back out).
 */
export function BottomTabs() {
  const t = useTranslations("dashboard.menu");
  const pathname = usePathname() ?? "";
  if (isAskPath(pathname)) return null;

  return (
    <nav aria-label={t("label")} className={styles.tabs}>
      {MENU_ITEMS.filter((item) => item.tab).map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.id}
            href={item.href}
            aria-current={isActiveItem(item, pathname) ? "page" : undefined}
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
