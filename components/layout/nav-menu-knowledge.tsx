"use client";

import { clsx } from "clsx";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ArrowRight, BookOpen, Books, Target, User, type AppIcon } from "@/components/ui/icons";
import surface from "@/components/sections/surface.module.css";
import styles from "./nav.module.css";

/**
 * The reference side of the site, as opposed to the branches that are read in
 * order. The nav's Knowledge menu and the phone sheet both list these.
 */
export const KNOWLEDGE_LINKS: readonly {
  href: string;
  /** Key in `common.nav` for the name; `<key>Hint` is the one-line description. */
  key: "dictionary" | "physicists" | "library" | "train";
  Icon: AppIcon;
}[] = [
  { href: "/dictionary", key: "dictionary", Icon: BookOpen },
  { href: "/physicists", key: "physicists", Icon: User },
  { href: "/library", key: "library", Icon: Books },
  { href: "/train", key: "train", Icon: Target },
];

/** True on any page that belongs to the Knowledge menu. */
export function inKnowledge(pathname: string): boolean {
  return KNOWLEDGE_LINKS.some((l) => pathname === l.href || pathname.startsWith(`${l.href}/`));
}

/**
 * The Knowledge menu: one tile per place. Each tile is its own pane, so the
 * panel's arrow keys (see `handlePaneKeys`) move across the row.
 */
export function NavMenuKnowledge({ onNavigate }: { onNavigate: () => void }) {
  const t = useTranslations("common.nav");
  const pathname = usePathname() ?? "";

  return (
    <div className={clsx(surface.tray, styles.tiles)}>
      {KNOWLEDGE_LINKS.map(({ href, key, Icon }) => {
        const here = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <div key={href} data-nav-pane className="flex min-w-0">
            <Link
              href={href}
              data-nav-row
              data-current={here || undefined}
              aria-current={here ? "page" : undefined}
              className={clsx("nav-link", styles.tile)}
              onClick={onNavigate}
            >
              <span className={styles.tileHead}>
                <span className={styles.tileIcon}>
                  <Icon size={20} aria-hidden="true" swap />
                </span>
                <ArrowRight aria-hidden="true" size={14} className={styles.tileArrow} />
              </span>
              <span className={styles.tileTitle}>{t(key)}</span>
              <span className={styles.tileHint}>{t(`${key}Hint`)}</span>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
