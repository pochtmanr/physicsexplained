"use client";

import type { ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";
import { MobileChatRail, MobileChatRailProvider } from "@/components/ask/mobile-chat-rail";
import { BottomTabs } from "./bottom-tabs";
import { isAskPath } from "./menu-items";
import { SideMenu, type SideMenuProps } from "./side-menu";
import styles from "./app-shell.module.css";

/**
 * Frame of the signed-in area: the side menu beside the page, the phone tab
 * bar under it, and the chat-history drawer Ask opens on a phone.
 */
export function AppShell({ children, ...menu }: SideMenuProps & { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  return (
    <MobileChatRailProvider>
      <div className={styles.frame} data-tabs={isAskPath(pathname) ? "off" : "on"}>
        <SideMenu {...menu} />
        <div className={styles.main}>{children}</div>
      </div>
      <BottomTabs />
      <MobileChatRail conversations={menu.conversations} />
    </MobileChatRailProvider>
  );
}
