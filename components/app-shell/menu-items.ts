import {
  Bookmark,
  CreditCard,
  Dumbbell,
  LayoutDashboard,
  MessageCircleQuestion,
  UserRound,
  type LucideIcon,
} from "lucide-react";

/**
 * Every destination of the signed-in area, in menu order. The side menu, the
 * phone tab bar and the navbar's account menu are all drawn from this list,
 * so a new section is one entry here plus its label under `dashboard.menu`.
 */
export interface MenuItem {
  /** Also the message key: `dashboard.menu.<id>`. */
  id: "home" | "saved" | "train" | "ask" | "account" | "billing";
  /** Path without the locale. */
  href: string;
  icon: LucideIcon;
  /** `main`: the top of the side menu. `account`: its foot. */
  group: "main" | "account";
  /** Shown in the phone tab bar (five at most fit). */
  tab: boolean;
  /** Active only on exactly this path, not on the pages under it. */
  exact?: boolean;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  { id: "home", href: "/dashboard", icon: LayoutDashboard, group: "main", tab: true, exact: true },
  { id: "saved", href: "/dashboard/saved", icon: Bookmark, group: "main", tab: true },
  { id: "train", href: "/dashboard/train", icon: Dumbbell, group: "main", tab: true },
  { id: "ask", href: "/ask", icon: MessageCircleQuestion, group: "main", tab: true },
  { id: "account", href: "/dashboard/account", icon: UserRound, group: "account", tab: true },
  { id: "billing", href: "/dashboard/billing", icon: CreditCard, group: "account", tab: false },
];

/** `pathname` without the locale, as `usePathname` from i18n/navigation gives it. */
export function isActiveItem(item: MenuItem, pathname: string): boolean {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function isAskPath(pathname: string): boolean {
  return pathname === "/ask" || pathname.startsWith("/ask/");
}

/**
 * The signed-in destinations as the navbar's avatar menu lists them.
 * `navKey` is the label under `common.nav`.
 */
export const ACCOUNT_LINKS = (
  [
    ["home", "dashboard"],
    ["saved", "saved"],
    ["train", "myTraining"],
    ["ask", "ask"],
    ["account", "account"],
    ["billing", "billing"],
  ] as const
).map(([id, navKey]) => ({ item: MENU_ITEMS.find((i) => i.id === id)!, navKey }));
