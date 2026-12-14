"use client";

import type { ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";
import { BottomTabs } from "./bottom-tabs";
import { isAskPath } from "./menu-items";
import { SideMenu, type SideMenuProps } from "./side-menu";
import styles from "./app-shell.module.css";

interface Props extends SideMenuProps {
  children: ReactNode;
}

/**
 * Frame of the signed-in area: the side menu beside the page and the phone
 * tab bar under it. Ask fills the page area with one card, so there the tab
 * bar gives its room back on a screen too short for both (`data-ask`).
 */
export function AppShell({ children, ...menu }: Props) {
  const inAsk = isAskPath(usePathname() ?? "");
  return (
    <>
      <div className={styles.frame} data-ask={inAsk}>
        <SideMenu {...menu} />
        <div className={styles.main}>{children}</div>
      </div>
      <BottomTabs />
    </>
  );
}
