"use client";

import { startTransition, useOptimistic } from "react";
import { usePathname } from "@/i18n/navigation";
import { isActiveItem, MENU_ITEMS, type MenuItem } from "./menu-items";

/**
 * The section to highlight. `go`, called from a link's `onNavigate`, moves it
 * at once: the optimistic value belongs to the same transition as the link's
 * navigation, so React drops it when that ends, whether the page changed or not.
 */
export function useActiveItem() {
  const pathname = usePathname() ?? "";
  const current = MENU_ITEMS.find((item) => isActiveItem(item, pathname))?.id ?? null;
  const [active, setActive] = useOptimistic<MenuItem["id"] | null>(current);
  const go = (id: MenuItem["id"]) => startTransition(() => setActive(id));
  return { pathname, current, active, go };
}
