"use client";

import { useEffect, useRef, useState } from "react";
import { linkTo, shareLink } from "@/lib/share";

/** How long "Link copied" shows before the control goes back to rest. */
const NOTICE_MS = 1600;

/**
 * Sharing a place on the page being read, for any control that offers it.
 * `notice` is set while a copied link (or a failure) is worth telling about.
 */
export function useShare({ anchor, title }: { anchor?: string | null; title?: string }) {
  const [notice, setNotice] = useState<"copied" | "failed" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const share = async () => {
    const result = await shareLink({ url: linkTo(window.location, anchor), title });
    if (result !== "copied" && result !== "failed") return;
    setNotice(result);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(null), NOTICE_MS);
  };

  return { share, notice };
}
