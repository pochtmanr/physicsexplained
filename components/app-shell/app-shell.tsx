"use client";

import type { ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";
import { MobileChatRail, MobileChatRailProvider } from "@/components/ask/mobile-chat-rail";
import { BottomTabs } from "./bottom-tabs";
import { ChatsPane, type ShellConversation } from "./chats-pane";
import { isAskPath } from "./menu-items";
import { SideMenu, type SideMenuProps } from "./side-menu";
import styles from "./app-shell.module.css";

interface Props extends SideMenuProps {
  conversations: readonly ShellConversation[];
  children: ReactNode;
}

/**
 * Frame of the signed-in area: the side menu beside the page, the phone tab
 * bar under it, and in Ask the chat list: a pane of its own from 1024px up,
 * a drawer below that.
 */
export function AppShell({ children, conversations, ...menu }: Props) {
  const pathname = usePathname() ?? "";
  const inAsk = isAskPath(pathname);
  return (
    <MobileChatRailProvider>
      <div className={styles.frame} data-tabs={inAsk ? "off" : "on"}>
        <SideMenu {...menu} />
        {inAsk ? <ChatsPane conversations={conversations} /> : null}
        <div className={styles.main}>{children}</div>
      </div>
      <BottomTabs />
      <MobileChatRail conversations={conversations} />
    </MobileChatRailProvider>
  );
}
