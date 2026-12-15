import type { ReactNode } from "react";
import { SideMenu, type SideMenuProps } from "./side-menu";
import styles from "./app-shell.module.css";

interface Props extends SideMenuProps {
  children: ReactNode;
}

/**
 * Frame of the signed-in area: the side menu beside the page from 768px up.
 * Phones have no app bar of their own; the site nav's menu reaches every
 * section (components/layout/mobile-nav.tsx).
 */
export function AppShell({ children, ...menu }: Props) {
  return (
    <div className={styles.frame}>
      <SideMenu {...menu} />
      <div className={styles.main}>{children}</div>
    </div>
  );
}
