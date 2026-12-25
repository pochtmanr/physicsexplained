"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "@/i18n/navigation";

// The dialog, its index and its stylesheet arrive the first time search is
// asked for; until then a page carries only this shortcut listener.
const SearchPanel = dynamic(() => import("./search-dialog").then((m) => m.SearchPanel), {
  ssr: false,
});

/** Mount point: the ⌘K / Ctrl+K shortcut, and whether the dialog is open. */
export function SearchCommand() {
  const [open, setOpen] = useState(false);
  const [wanted, setWanted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key?.toLowerCase() === "k") {
        e.preventDefault();
        setWanted(true);
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Any navigation closes it, including back/forward.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const close = useCallback(() => setOpen(false), []);

  if (!wanted) return null;
  return <SearchPanel open={open} pathname={pathname} onClose={close} />;
}
