"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { toggleSaved, useSaved } from "@/lib/saved/client-store";
import { hrefForKey, keyFromPathname } from "@/lib/saved/keys";

/**
 * Saving one item, for any control that offers it (the bookmark chip, a row in
 * a figure's ⋯ menu). `itemKey` left out: the page being read. `key` is null
 * when there is nothing to save. Signed out, `toggle` sends the reader to
 * sign in and the save finishes when they return.
 */
export function useSaveToggle(itemKey?: string | null) {
  const t = useTranslations("common.save");
  const pathname = usePathname();
  const router = useRouter();
  const { keys } = useSaved();
  const [justSaved, setJustSaved] = useState(false);
  const [failed, setFailed] = useState(false);

  const key = itemKey === undefined ? keyFromPathname(pathname ?? "") : itemKey;
  const saved = key ? keys.has(key) : false;
  const label = failed ? t("error") : saved ? t("remove") : t("save");

  const toggle = async () => {
    if (!key) return;
    setFailed(false);
    const result = await toggleSaved(key);
    setJustSaved(result === "saved");
    if (result === "error") setFailed(true);
    if (result === "signed-out") {
      // Come back to the thing itself: for a figure, to its anchor.
      const back = hrefForKey(key) ?? pathname ?? "/";
      router.push(`/sign-in?next=${encodeURIComponent(back)}`);
    }
  };

  return { key, saved, label, failed, justSaved, toggle };
}
