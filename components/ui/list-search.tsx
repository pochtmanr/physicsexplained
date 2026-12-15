"use client";

import { useEffect, useState } from "react";
import { fold } from "@/lib/search/match";
import { SearchField } from "./search-field";

interface Props {
  /** Id of the element that holds the list. */
  targetId: string;
  label: string;
  placeholder: string;
  clearLabel: string;
  /** Shown under the field when nothing matches. */
  emptyText: string;
}

/**
 * In-page search over a server-rendered list. Items carry `data-search` (the
 * text to match); groups carry `data-search-group` and hide when none of their
 * items match. The markup stays on the server, so the page is whole without JS.
 */
export function ListSearch({ targetId, label, placeholder, clearLabel, emptyText }: Props) {
  const [query, setQuery] = useState("");
  const [empty, setEmpty] = useState(false);

  useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    const words = fold(query.trim()).split(/\s+/).filter(Boolean);
    let shown = 0;
    root.querySelectorAll<HTMLElement>("[data-search]").forEach((el) => {
      const text = fold(el.dataset.search ?? "");
      const hit = words.every((w) => text.includes(w));
      el.hidden = !hit;
      if (hit) shown++;
    });
    root.querySelectorAll<HTMLElement>("[data-search-group]").forEach((group) => {
      group.hidden = !group.querySelector("[data-search]:not([hidden])");
    });
    setEmpty(words.length > 0 && shown === 0);
  }, [query, targetId]);

  return (
    <div className="px-1 pt-2 md:px-0 md:pt-3">
      <SearchField
        label={label}
        clearLabel={clearLabel}
        placeholder={placeholder}
        value={query}
        onValueChange={setQuery}
        className="w-full md:max-w-md"
      />
      <p role="status" className={empty ? "px-3 pt-3 text-sm text-[var(--color-fg-2)]" : "sr-only"}>
        {empty ? emptyText : ""}
      </p>
    </div>
  );
}
