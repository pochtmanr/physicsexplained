import {
  Bookmark,
  CreditCard,
  Target,
  LayoutDashboard,
  MessageCircleQuestion,
  UserRound,
  type AppIcon,
} from "@/components/ui/icons";

/**
 * Every destination of the signed-in area, in menu order. The side menu and
 * the navbar's account menus are drawn from this list,
 * so a new section is one entry here plus its label under `dashboard.menu`.
 */
export interface MenuItem {
  /** Also the message key: `dashboard.menu.<id>`. */
  id: "home" | "saved" | "train" | "ask" | "account" | "billing";
  /** Path without the locale. */
  href: string;
  icon: AppIcon;
  /** `main`: the top of the side menu. `account`: its foot. */
  group: "main" | "account";
  /** Active only on exactly this path, not on the pages under it. */
  exact?: boolean;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  { id: "home", href: "/dashboard", icon: LayoutDashboard, group: "main", exact: true },
  { id: "saved", href: "/dashboard/saved", icon: Bookmark, group: "main" },
  { id: "train", href: "/dashboard/train", icon: Target, group: "main" },
  { id: "ask", href: "/ask", icon: MessageCircleQuestion, group: "main" },
  { id: "account", href: "/dashboard/account", icon: UserRound, group: "account" },
  { id: "billing", href: "/dashboard/billing", icon: CreditCard, group: "account" },
];

/** `pathname` without the locale, as `usePathname` from i18n/navigation gives it. */
export function isActiveItem(item: MenuItem, pathname: string): boolean {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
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

/** A section's side-menu icon, for its page header. */
export function menuIcon(id: MenuItem["id"]): AppIcon {
  return MENU_ITEMS.find((i) => i.id === id)!.icon;
}
